import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.name || !body.businessName || !body.email || !body.message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey === "your_key_here") {
      return NextResponse.json(
        { error: "WEB3FORMS_ACCESS_KEY is not set in .env.local. Please configure your Web3Forms access key." },
        { status: 500 }
      );
    }

    // Submit to Web3Forms API
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: body.name,
        business_name: body.businessName,
        email: body.email,
        phone: body.phone || "Not provided",
        message: body.message,
        subject: `New GlamTry Demo Request from ${body.businessName}`,
        from_name: "GlamTry Platform",
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      return NextResponse.json(
        { error: data.message || "Failed to submit request to Web3Forms." },
        { status: response.status || 400 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("Error submitting demo request to Web3Forms:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
