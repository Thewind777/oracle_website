export interface PricingOption {
    days: number;
    impressions: string;
    price: number;
}

export interface Package {
    id: string;
    name: string;
    nameEn: string;
    color: string;
    badgeColor: string;
    options: PricingOption[];
}

export interface FormData {
    // Step 1 - Contact
    fullName: string;
    phone: string;
    whatsapp: string;
    city: string;
    // Step 2 - Business
    businessName: string;
    businessType: string;
    facebookUrl: string;
    businessDescription: string;
    // Step 3 - Page Status
    followersCount: string;
    pageActivity: string;
    // Step 4 - Campaign Goal
    campaignGoal: string;
    additionalNotes: string;
    // Step 5 - Package
    selectedPackage: string;
    selectedDuration: number;
    // Step 6 - Creative Assets
    hasCreativeAssets: string;
    creativeAssets: File[];
    // Step 7 - Payment
    paymentMethod: string;
    preferredBranch: string;
    transferReceipt: File | null;
    // Step 8 - Facebook Access
    needsAccessHelp: string;
}

export type FormStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface BusinessType {
    value: string;
    label: string;
}

export interface CampaignGoal {
    value: string;
    label: string;
}

export interface SubmissionRecord {
    timestamp: string;
    requestId: string;
    name: string;
    phone: string;
    whatsapp: string;
    city: string;
    businessName: string;
    businessType: string;
    facebookUrl: string;
    followersRange: string;
    pageActivity: string;
    campaignGoal: string;
    package: string;
    duration: string;
    price: string;
    paymentMethod: string;
    preferredBranch: string;
    transferReceiptUrl: string;
    creativeAssetsUrls: string;
    notes: string;
    status: string;
}