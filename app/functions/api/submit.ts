// Cloudflare Pages Function — handles form submission to Google Sheets
// Environment variable required: GOOGLE_CREDENTIALS_B64 (base64 of service account JSON)

interface Env {
  GOOGLE_CREDENTIALS_B64?: string;
}

interface FormData {
  businessName: string;
  ownerName: string;
  phone: string;
  facebookLink?: string;
  facebookPostUrl?: string;
  businessType: string;
  city: string;
  description: string;
  targetAudience?: string;
  goal: string;
  campaignDuration: string;
  budget: string;
  package: string;
  paymentMethod: string;
}

const SPREADSHEET_ID = '1ctYJXqGI4oybvgP63142whBwv0Z4qaFhcV_a0FbBNWA';

function base64url(strOrBuffer: string | ArrayBuffer): string {
  let base64 = '';
  if (typeof strOrBuffer === 'string') {
    base64 = btoa(unescape(encodeURIComponent(strOrBuffer)));
  } else {
    const bytes = new Uint8Array(strOrBuffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    base64 = btoa(binary);
  }
  return base64.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function pemToDer(pem: string): ArrayBuffer {
  const pemContents = pem
    .replace(/-----BEGIN PRIVATE KEY-----/, '')
    .replace(/-----END PRIVATE KEY-----/, '')
    .replace(/\s+/g, '');
  const binaryStr = atob(pemContents);
  const len = binaryStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryStr.charCodeAt(i);
  }
  return bytes.buffer;
}

async function signJwt(clientEmail: string, privateKeyPem: string): Promise<string> {
  const header = { alg: 'RS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now,
  };

  const headerStr = base64url(JSON.stringify(header));
  const payloadStr = base64url(JSON.stringify(payload));
  const dataToSign = `${headerStr}.${payloadStr}`;

  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(dataToSign);
  const derBuffer = pemToDer(privateKeyPem);

  const cryptoKey = await crypto.subtle.importKey(
    'pkcs8',
    derBuffer,
    { name: 'RSASSA-PKCS1-v1_5', hash: { name: 'SHA-256' } },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', cryptoKey, dataBuffer);
  const signatureStr = base64url(signature);
  return `${dataToSign}.${signatureStr}`;
}

async function getAccessToken(clientEmail: string, privateKeyPem: string): Promise<string> {
  const jwt = await signJwt(clientEmail, privateKeyPem);

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Failed to get access token: ${response.statusText} - ${errText}`);
  }

  const data = (await response.json()) as { access_token: string };
  return data.access_token;
}

async function appendToSheet(values: string[][], env: Env) {
  const b64 = (env.GOOGLE_CREDENTIALS_B64 || '').replace(/\s/g, '');
  if (!b64) {
    throw new Error('GOOGLE_CREDENTIALS_B64 environment variable is not set');
  }

  const binString = atob(b64);
  const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0)!);
  const credentials = JSON.parse(new TextDecoder().decode(bytes));

  const token = await getAccessToken(credentials.client_email, credentials.private_key);

  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/A:T:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values }),
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Failed to append to sheet: ${response.statusText} - ${errText}`);
  }

  return { success: true };
}

const goalLabels: Record<string, string> = {
  messages: 'زيادة الرسائل',
  followers: 'زيادة المتابعين',
  sales: 'زيادة المبيعات',
  engagement: 'زيادة التفاعل',
};

const packageLabels: Record<string, string> = {
  bronze: 'برونزية',
  gold: 'ذهبية',
  diamond: 'ماسية',
};

const paymentMethodLabels: Record<string, string> = {
  bank: 'تحويل بنكي',
  cash_driver: 'كاش عبر سائق',
  in_person: 'دفع حضوري',
};

export async function onRequest(context: { request: Request; env: Env }) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // Handle preflight
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (context.request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = (await context.request.json()) as FormData;
    const timestamp = new Date().toISOString();

    const row = [
      timestamp,                                                // A: Timestamp
      body.businessName || '',                                  // B: Business Name
      body.ownerName || '',                                     // C: Owner Name
      body.phone || '',                                         // D: Phone
      body.facebookLink || '',                                  // E: Facebook Page
      body.facebookPostUrl || '',                               // F: Facebook Post URL
      body.businessType || '',                                  // G: Business Type
      body.city || '',                                          // H: City
      body.description || '',                                   // I: Product/Service Description
      body.targetAudience || '',                                // J: Target Audience
      goalLabels[body.goal] || body.goal || '',                 // K: Campaign Goal
      body.campaignDuration || '',                              // L: Campaign Duration (days)
      body.budget || '',                                        // M: Budget
      packageLabels[body.package] || body.package || '',        // N: Package
      paymentMethodLabels[body.paymentMethod] || '',             // O: Payment Method
    ];

    const result = await appendToSheet([row], context.env);

    return new Response(JSON.stringify({ success: true, timestamp }), {
      status: 200,
      headers: { ...headers, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Submit error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to save to spreadsheet',
        details: error instanceof Error ? error.message : String(error),
      }),
      {
        status: 500,
        headers: { ...headers, 'Content-Type': 'application/json' },
      }
    );
  }
}