"use client";

import { useState, useRef, useEffect, type FormEvent, type ChangeEvent, type FocusEvent } from "react";
import {
    CONTACT_FIELDS,
    CONTACT_LIMITS,
    normalizeContact,
    validateContact,
    validateContactField,
    type ContactErrors,
    type ContactField,
} from "@/lib/contact-validation";
import {
    Turnstile,
    type TurnstileInstance,
} from "@marsidev/react-turnstile";

import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Mail,
    Send,
    CheckCircle2,
    Clock,
    AlertCircle,
} from "lucide-react";
import {
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";
import {
    SiHackerrank,
    SiLeetcode,
} from "react-icons/si";

export default function Contact() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [turnstileToken, setTurnstileToken] =
        useState<string | null>(null);

    const [errorMessage, setErrorMessage] = useState("");
    const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
    const [turnstileError, setTurnstileError] = useState("");
    const [cooldownUntil, setCooldownUntil] = useState(0);
    const [remainingSeconds, setRemainingSeconds] = useState(0);
    const submittingRef = useRef(false);

    useEffect(() => {
        if (!cooldownUntil) return;

        const timer = window.setInterval(() => {
            const remaining = Math.max(
                0,
                Math.ceil((cooldownUntil - Date.now()) / 1000)
            );
            setRemainingSeconds(remaining);
            if (remaining === 0) {
                window.clearInterval(timer);
            }
        }, 1000);

        return () => window.clearInterval(timer);
    }, [cooldownUntil]);

    const cooldownLabel = `${Math.floor(remainingSeconds / 60)}:${String(
        remainingSeconds % 60
    ).padStart(2, "0")}`;

    const turnstileRef = useRef<TurnstileInstance>(null);

    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;


    function focusFirstError(form: HTMLFormElement, errors: ContactErrors) {
        const firstField = CONTACT_FIELDS.find((field) => errors[field]);

        if (firstField) {
            const input = form.elements.namedItem(firstField);
            if (input instanceof HTMLElement) input.focus();
        }
    }

    function getFieldProps(field: ContactField) {
        return {
            name: field,
            maxLength: CONTACT_LIMITS[field],
            required: true,
            readOnly: loading,
            "aria-invalid": Boolean(fieldErrors[field]),
            "aria-describedby": fieldErrors[field]
                ? `contact-${field}-error`
                : undefined,
            onBlur: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                const value = event.currentTarget.value;
                const error = validateContactField(field, value);

                setFieldErrors((previous) => ({
                    ...previous,
                    [field]: error,
                }));
            },
            onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                const value = event.currentTarget.value;

                // Revalidate a field while the user corrects an existing error.
                setFieldErrors((previous) => {
                    if (!previous[field]) return previous;

                    return {
                        ...previous,
                        [field]: validateContactField(field, value),
                    };
                });
            },
        };
    }

    function renderFieldError(field: ContactField) {
        return fieldErrors[field] ? (
            <p id={`contact-${field}-error`} className="contact-field-error" role="alert">
                {fieldErrors[field]}
            </p>
        ) : null;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (submittingRef.current || loading || remainingSeconds > 0 || !turnstileToken) {
            return;
        }

        const form = event.currentTarget;
        const formData = new FormData(form);
        const values = normalizeContact({
            name: String(formData.get("name") ?? ""),
            email: String(formData.get("email") ?? ""),
            subject: String(formData.get("subject") ?? ""),
            message: String(formData.get("message") ?? ""),
        });

        const errors = validateContact(values);
        setFieldErrors(errors);
        setErrorMessage("");
        setStatus("idle");

        // Stop locally without calling the API or consuming a rate-limit attempt.
        if (Object.keys(errors).length > 0) {
            focusFirstError(form, errors);
            return;
        }

        submittingRef.current = true;
        setLoading(true);

        try {
            const payload = { ...values, turnstileToken };

            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json().catch(() => null);

            if (response.status === 429) {
                const retryAfter = Number(
                    response.headers.get("Retry-After") ?? result?.retryAfter
                );
                const seconds = Number.isFinite(retryAfter) && retryAfter > 0
                    ? Math.ceil(retryAfter)
                    : 60;

                setCooldownUntil(Date.now() + seconds * 1000);
                setRemainingSeconds(seconds);
                setErrorMessage("Too many requests. Please wait before trying again.");
                setStatus("error");
                return;
            }

            if (response.status === 400 && result?.fieldErrors) {
                const errors: ContactErrors = {};

                for (const field of CONTACT_FIELDS) {
                    const error = result.fieldErrors[field];

                    if (typeof error === "string") errors[field] = error;
                }

                if (Object.keys(errors).length > 0) {
                    setFieldErrors(errors);
                    focusFirstError(form, errors);
                    setErrorMessage("Please correct the highlighted fields.");
                    setStatus("error");
                    return;
                }
            }

            if (!response.ok || !result?.success) {
                throw new Error(
                    typeof result?.message === "string"
                        ? result.message
                        : "Unable to send your message."
                );
            }

            setStatus("success");
            form.reset();
            setFieldErrors({});

        } catch (error) {
            console.error("Contact form error:", error);
            setErrorMessage(
                error instanceof Error && !(error instanceof TypeError)
                    ? error.message
                    : "Unable to send your message. Please try again or email me directly."
            );
            setStatus("error");

        } finally {
            setTurnstileToken(null);
            turnstileRef.current?.reset();
            submittingRef.current = false;
            setLoading(false);
        }
    }



    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">

                {/* HEADER */}

                <motion.div
                    className="contact-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="contact-eyebrow">
                        05 / GET IN TOUCH
                    </span>

                    <h2 className="contact-title">
                        Let&apos;s Work
                        <span> Together.</span>
                    </h2>

                    <p className="contact-intro">
                        Have an interesting project, an opportunity,
                        or just want to connect? I&apos;d love to hear from you.
                        Let&apos;s create something meaningful together.
                    </p>
                </motion.div>

                {/* CONTACT CONTENT */}

                <div className="contact-grid">

                    {/* LEFT SIDE */}

                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="contact-small-heading">
                            HAVE A PROJECT IN MIND?
                        </span>

                        <h3>
                            Let&apos;s turn your
                            <br />
                            ideas into <span>reality.</span>
                        </h3>

                        <p className="contact-description">
                            I&apos;m always open to discussing new projects,
                            creative ideas and opportunities to be part
                            of something great.
                        </p>

                        {/* EMAIL */}

                        <a
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=sujalyadav328@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="contact-email"
                        >
                            <span className="contact-icon">
                                <Mail size={21} aria-hidden="true" />
                            </span>

                            <span className="contact-email-text">
                                <small>EMAIL ME AT</small>
                                <strong>sujalyadav328@gmail.com</strong>
                            </span>

                            <ArrowUpRight size={19} aria-hidden="true" />
                        </a>

                        {/* SOCIAL LINKS */}

                        <div className="contact-socials">
                            <span>FIND ME ON</span>

                            <a
                                href="https://github.com/29sujal"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub profile"
                            >
                                <FaGithub size={19} aria-hidden="true" />
                                GitHub
                                <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/sujal-yadav-7547b4252"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn profile"
                            >
                                <FaLinkedin size={19} aria-hidden="true" />
                                LinkedIn
                                <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                            <a
                                href="https://www.hackerrank.com/profile/sujalyadav915"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="HackerRank profile"
                            >
                                <SiHackerrank size={19} aria-hidden="true" />
                                HackerRank
                                <ArrowUpRight size={14} aria-hidden="true" />
                            </a>

                            <a
                                href="https://leetcode.com/u/Sujal290"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LeetCode profile"
                            >
                                <SiLeetcode size={19} aria-hidden="true" />
                                LeetCode
                                <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                        </div>

                        <div className="contact-availability">
                            <span className="availability-dot" />
                            Open to opportunities and collaborations
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE - FORM */}

                    <motion.div
                        className="contact-form-wrapper"
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="contact-form-heading">
                            <span>01 / SEND A MESSAGE</span>
                            <h3>Drop me a line.</h3>
                        </div>

                        <form
                            className="contact-form"
                            onSubmit={handleSubmit}
                            noValidate
                        >
                            <div className="contact-form-row">
                                <div className="contact-field">
                                    <label htmlFor="contact-name">
                                        Your Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        placeholder="John Doe"
                                        autoComplete="name"
                                        {...getFieldProps("name")}
                                    />
                                    {renderFieldError("name")}
                                </div>

                                <div className="contact-field">
                                    <label htmlFor="contact-email">
                                        Your Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        placeholder="john@example.com"
                                        autoComplete="email"
                                        {...getFieldProps("email")}
                                    />
                                    {renderFieldError("email")}
                                </div>
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-subject">
                                    Subject
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    placeholder="What's this about?"
                                    {...getFieldProps("subject")}
                                />
                                {renderFieldError("subject")}
                            </div>

                            <div className="contact-field">
                                <label htmlFor="contact-message">
                                    Your Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows={5}
                                    placeholder="Tell me about your project or idea..."
                                    {...getFieldProps("message")}
                                />
                                {renderFieldError("message")}
                            </div>


                            <div className="contact-turnstile">
                                {siteKey ? (
                                    <Turnstile
                                        ref={turnstileRef}
                                        siteKey={siteKey}
                                        onSuccess={(token) => {
                                            setTurnstileToken(token);
                                            setTurnstileError("");
                                        }}
                                        onExpire={() => {
                                            setTurnstileToken(null);
                                            turnstileRef.current?.reset();
                                        }}
                                        onError={() => {
                                            setTurnstileToken(null);
                                            setTurnstileError("Security verification could not load. Please refresh the page or email me directly.");
                                        }}
                                        options={{
                                            theme: "dark",
                                            size: "flexible",
                                            appearance: "interaction-only",
                                            action: "contact",
                                        }}
                                    />
                                ) : (
                                    <p className="contact-status error" role="alert">
                                        Security verification is unavailable.
                                    </p>
                                )}
                                {siteKey && turnstileError && (
                                    <p className="contact-status error" role="alert">
                                        {turnstileError}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                className="contact-submit"
                                disabled={loading || remainingSeconds > 0 || !turnstileToken}
                            >
                                {loading ? (
                                    <>
                                        Sending...
                                    </>
                                ) : remainingSeconds > 0 ? (
                                    <>
                                        <Clock size={17} aria-hidden="true" />
                                        Try again in {cooldownLabel}
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send size={17} aria-hidden="true" />
                                    </>
                                )}
                            </button>

                            {status === "success" && (
                                <p className="contact-status success" role="status">
                                    <CheckCircle2 size={17} aria-hidden="true" />
                                    Message sent successfully! Thank you.
                                </p>
                            )}

                            {status === "error" && (
                                errorMessage.startsWith("Too many requests.") &&
                                    remainingSeconds === 0 ? (
                                    <p className="contact-status success" role="status">
                                        <CheckCircle2 size={17} aria-hidden="true" />
                                        The waiting period has ended. You can try again.
                                    </p>
                                ) : (
                                    <p className="contact-status error" role="alert">
                                        <AlertCircle size={17} aria-hidden="true" />
                                        {errorMessage}
                                    </p>
                                )
                            )}
                        </form>
                    </motion.div>

                </div>

                {/* BOTTOM NOTE */}

                <div className="contact-bottom">
                    <span>HAVE A GREAT IDEA? LET&apos;S BUILD IT.</span>

                    <a href="#contact">
                        SAY HELLO
                        <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                </div>

            </div>
        </section>
    );
}
