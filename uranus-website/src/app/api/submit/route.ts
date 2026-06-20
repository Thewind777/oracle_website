import { NextResponse } from "next/server";
import { appendToSheet } from "@/lib/google";

export const runtime = "edge";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const timestamp = new Date().toISOString();

        const values = [[
            timestamp,
            body.requestId || "",
            body.fullName || "",
            body.phone || "",
            body.whatsapp || "",
            body.city || "",
            body.businessName || "",
            body.businessType || "",
            body.facebookUrl || "",
            body.followersCount || "",
            body.pageActivity || "",
            body.campaignGoal || "",
            body.selectedPackage || "",
            String(body.selectedDuration || ""),
            String(body.price || ""),
            body.paymentMethod || "",
            body.preferredBranch || "",
            body.transferReceiptUrl || "",
            body.notes || "",
            "Pending",
        ]];

        const result = await appendToSheet(values);

        if (!result.success) {
            return NextResponse.json(
                { 
                    error: "Failed to save to spreadsheet", 
                    details: result.error instanceof Error ? result.error.message : String(result.error)
                },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, requestId: body.requestId });
    } catch (error) {
        console.error("Submit error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}