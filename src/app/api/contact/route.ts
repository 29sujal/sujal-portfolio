
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactRateLimit } from "@/lib/ratelimit";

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

        // CHECK ENVIRONMENT VARIABLES

        if (!apiKey || !recipient || !turnstileSecret) {
            return NextResponse.json(
                { message: "Contact service is not configured." },
                { status: 500 }
            );
        }

        // IDENTIFY VISITOR

        const ip =
            process.env.VERCEL === "1"
                ? request.headers
                    .get("x-vercel-forwarded-for")
                    ?.split(",")[0]
                    ?.trim()
                : "localhost";

        const identifier = ip || "unknown";

        // RATE LIMITING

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
                        message:
                            "Too many requests. Please try again later.",
                        retryAfter,
                    },
                    {
                        status: 429,
                        headers: {
                            "Retry-After": String(retryAfter),
                            "X-RateLimit-Limit": String(limit),
                            "X-RateLimit-Remaining": String(remaining),
                            "X-RateLimit-Reset": String(
                                Math.ceil(reset / 1000)
                            ),
                        },
                    }
                );
            }
        } catch (error) {
            console.error("Rate limiting error:", error);

            return NextResponse.json(
                {
                    message:
                        "Contact service is temporarily unavailable. Please try again later.",
                },
                { status: 503 }
            );
        }

        // VALIDATE REQUEST DATA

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

        const name = body.name.trim();
        const email = body.email.trim();
        const subject = body.subject.trim();
        const message = body.message.trim();

        // REQUIRED FIELD VALIDATION

        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { message: "All fields are required." },
                { status: 400 }
            );
        }

        // FIELD LENGTH VALIDATION

        if (
            name.length > 100 ||
            email.length > 254 ||
            subject.length > 150 ||
            message.length > 5000
        ) {
            return NextResponse.json(
                { message: "One or more fields are too long." },
                { status: 400 }
            );
        }

        // EMAIL VALIDATION

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { message: "Please enter a valid email address." },
                { status: 400 }
            );
        }

        // TURNSTILE TOKEN VALIDATION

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

        // VERIFY TOKEN WITH CLOUDFLARE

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
                { message: "Security verification is unavailable." },
                { status: 502 }
            );
        }

        const verification: TurnstileResponse =
            await verificationResponse.json();

        if (verification.success !== true) {
            return NextResponse.json(
                {
                    message:
                        "Security verification failed. Please try again.",
                },
                { status: 403 }
            );
        }

        // TURNSTILE HOSTNAME AND ACTION VALIDATION

        const isLocalDevelopment =
            process.env.NODE_ENV === "development" &&
            process.env.VERCEL !== "1";

        if (!isLocalDevelopment) {
            const expectedHostname =
                "sujalyadav-portfolio.vercel.app";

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
                    {
                        message:
                            "Security verification failed. Please try again.",
                    },
                    { status: 403 }
                );
            }
        }

        // SEND EMAIL USING RESEND

        // SEND EMAIL USING RESEND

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
                { message: "Unable to send your message." },
                { status: 502 }
            );
        }

        // SUCCESS RESPONSE

        return NextResponse.json({
            success: true,
            message: "Message sent successfully!",
            id: data?.id,
        });

    } catch (error) {
        console.error("Contact API error:", error);

        return NextResponse.json(
            {
                message:
                    "Something went wrong. Please try again.",
            },
            { status: 500 }
        );
    }
}
