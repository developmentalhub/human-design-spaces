const sectors = new Set([
  "Hospitality & Tourism",
  "Healthcare & Rehabilitation",
  "Aged Care & Retirement Living",
  "Early Childhood & Education",
  "Accessible Housing",
  "Commercial Interiors",
  "Other / Multidisciplinary",
]);

function readField(
  data: Record<string, unknown>,
  key: string,
  maxLength: number
) {
  const value = data[key];

  if (typeof value !== "string") return "";

  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  if (
    !request.headers.get("content-type")?.includes("application/json")
  ) {
    return Response.json(
      { error: "Invalid request format." },
      { status: 415 }
    );
  }

  let data: Record<string, unknown>;

  try {
    const body = await request.text();

    if (body.length > 20000) {
      return Response.json(
        { error: "Your enquiry is too long." },
        { status: 413 }
      );
    }

    const parsed = JSON.parse(body);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid data");
    }

    data = parsed;

  } catch {
    return Response.json(
      { error: "Invalid enquiry details." },
      { status: 400 }
    );
  }

  const name = readField(data, "name", 120);
  const email = readField(data, "email", 254);
  const organisation = readField(data, "organisation", 160);
  const location = readField(data, "location", 160);
  const sector = readField(data, "sector", 100);
  const stage = readField(data, "stage", 120);
  const support = readField(data, "support", 160);
  const message = readField(data, "message", 5000);

  if (readField(data, "website", 300)) {
    return Response.json(
      { error: "Unable to submit this enquiry." },
      { status: 400 }
    );
  }

  if (
    !name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !sectors.has(sector) ||
    !message
  ) {
    return Response.json(
      { error: "Please complete the required fields." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;

  // Do not activate email delivery until the mailbox
  // and sending domain have been configured and tested.

  if (
    !apiKey ||
    !from ||
    process.env.ENQUIRY_ENABLED !== "true"
  ) {
    return Response.json(
      {
        error:
          "Online enquiries are not yet available. Please try again later.",
      },
      { status: 503 }
    );
  }

  const text = [
    "NEW HUMAN DESIGN SPACES PROJECT ENQUIRY",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Organisation: ${organisation || "Not provided"}`,
    `Location: ${location || "Not provided"}`,
    `Sector: ${sector}`,
    `Stage: ${stage || "Not provided"}`,
    `Support: ${support || "Not provided"}`,
    "",
    "Project details:",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: ["hello@humandesignspaces.com"],
        reply_to: email,
        subject: `Human Design Spaces enquiry | ${sector}`,
        text,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Enquiry delivery failed:", response.status);

      return Response.json(
        {
          error:
            "Your enquiry could not be delivered. Please try again later.",
        },
        { status: 502 }
      );
    }

    return Response.json({ success: true });

  } catch {
    return Response.json(
      { error: "The enquiry service is temporarily unavailable." },
      { status: 503 }
    );
  }
}