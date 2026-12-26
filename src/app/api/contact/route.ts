import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactRateLimit } from "@/lib/ratelimit";
import { normalizeContact, validateContact } from "@/lib/contact-validation";

type TurnstileResponse = {
    success: boolean;
    hostname?: string;
    action?: string;
    "error-codes"?: string[];
};

export async function POST(request: Request) {
    try {
        const apiKey = process.env.RESEND_API_KEY;
        const recipient = process.env.CONTACT_EMAIL;
        const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;

        if (!apiKey || !recipient || !turnstileSecret) {
            return NextResponse.json(
                { message: "Contact service is temporarily unavailable. Please try again later." },
                { status: 500 }
            );
        }

        // Identify the visitor and keep the existing distributed rate limit.
        const ip =
            process.env.VERCEL === "1"
                ? request.headers
                    .get("x-vercel-forwarded-for")
                    ?.split(",")[0]
                    ?.trim()
                : "localhost";

        const identifier = ip || "unknown";

        try {
            const { success, limit, remaining, reset } =
                await contactRateLimit.limit(identifier);

            if (!success) {
                const retryAfter = Math.max(
                    1,
                    Math.ceil((reset - Date.now()) / 1000)
                );

                return NextResponse.json(
                    {
                        message: "Too many requests. Please try again later.",
                        retryAfter,
                    },
                    {
                        status: 429,
                        headers: {
                            "Retry-After": String(retryAfter),
                            "X-RateLimit-Limit": String(limit),
                            "X-RateLimit-Remaining": String(remaining),
                            "X-RateLimit-Reset": String(Math.ceil(reset / 1000)),
                        },
                    }
                );
            }
        } catch (error) {
            console.error("Rate limiting error:", error);

            return NextResponse.json(
                { message: "Contact service is temporarily unavailable. Please try again later." },
                { status: 503 }
            );
        }

        // Validate the submitted data even if frontend validation is bypassed.
        const body = await request.json().catch(() => null);

        if (
            !body ||
            typeof body.name !== "string" ||
            typeof body.email !== "string" ||
            typeof body.subject !== "string" ||
            typeof body.message !== "string"
        ) {
            return NextResponse.json(
                { message: "Invalid request data." },
                { status: 400 }
            );
        }

        const values = normalizeContact({
            name: body.name,
            email: body.email,
            subject: body.subject,
            message: body.message,
        });

        const fieldErrors = validateContact(values);

        if (Object.keys(fieldErrors).length > 0) {
            return NextResponse.json(
                {
                    message: "Please correct the highlighted fields.",
                    fieldErrors,
                },
                { status: 400 }
            );
        }

        const { name, email, subject, message } = values;

        // Verify the Turnstile token before sending any email.
        if (
            typeof body.turnstileToken !== "string" ||
            !body.turnstileToken.trim() ||
            body.turnstileToken.length > 2048
        ) {
            return NextResponse.json(
                { message: "Security verification is required." },
                { status: 400 }
            );
        }

        let verification: TurnstileResponse;

        try {
            const verificationResponse = await fetch(
                "https://challenges.cloudflare.com/turnstile/v0/siteverify",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        secret: turnstileSecret,
                        response: body.turnstileToken,
                    }),
                    cache: "no-store",
                    signal: AbortSignal.timeout(10000),
                }
            );

            if (!verificationResponse.ok) {
                return NextResponse.json(
                    { message: "Security verification is temporarily unavailable. Please try again." },
                    { status: 502 }
                );
            }

            verification = await verificationResponse.json();
        } catch (error) {
            console.error("Turnstile verification error:", error);

            return NextResponse.json(
                { message: "Security verification is temporarily unavailable. Please try again." },
                { status: 502 }
            );
        }

        if (verification.success !== true) {
            return NextResponse.json(
                { message: "Security verification failed. Please try again." },
                { status: 403 }
            );
        }

        // Keep the existing production hostname and action checks.
        const isLocalDevelopment =
            process.env.NODE_ENV === "development" &&
            process.env.VERCEL !== "1";

        if (!isLocalDevelopment) {
            const expectedHostname = "sujalyadav-portfolio.vercel.app";
            const expectedAction = "contact";

            if (
                verification.hostname !== expectedHostname ||
                verification.action !== expectedAction
            ) {
                console.warn("Turnstile verification mismatch:", {
                    hostname: verification.hostname,
                    action: verification.action,
                });

                return NextResponse.json(
                    { message: "Security verification failed. Please try again." },
                    { status: 403 }
                );
            }
        }

        // Provider errors stay in server logs, not the public response.
        const resend = new Resend(apiKey);

        const { data, error } = await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: [recipient],
            replyTo: email,
            subject: `Portfolio Contact: ${subject}`,
            text: `
New message from your portfolio.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
            `,
        });

        if (error) {
            console.error("Resend error:", error);

            return NextResponse.json(
                { message: "The email service could not send your message. Please try again later or email me directly." },
                { status: 502 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Message sent successfully!",
            id: data?.id,
        });
    } catch (error) {
        console.error("Contact API error:", error);

        return NextResponse.json(
            { message: "Something went wrong. Please try again or email me directly." },
            { status: 500 }
        );
    }
}
