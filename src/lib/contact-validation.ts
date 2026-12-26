export const CONTACT_FIELDS = ["name", "email", "subject", "message"] as const;

export type ContactField = (typeof CONTACT_FIELDS)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
    name: 100,
    email: 254,
    subject: 150,
    message: 5000,
} as const;

export function normalizeContact(values: ContactValues): ContactValues {
    return {
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
    };
}

// Practical validation for common email addresses, not mailbox verification.
function isValidEmail(email: string): boolean {
    const parts = email.split("@");

    if (parts.length !== 2) return false;

    const [local, domain] = parts;

    if (local.length > 64 || domain.length > 253) return false;

    // Dot-separated local-part segments; allows common + aliases.
    const localPattern = /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*$/i;

    // Valid DNS-style labels and a 2+ letter or punycode TLD.
    const domainPattern = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{1,58}[a-z0-9])$/i;

    return localPattern.test(local) && domainPattern.test(domain);
}

export function validateContactField(
    field: ContactField,
    rawValue: string
): string | undefined {
    const value = rawValue.trim();

    switch (field) {
        case "name":
            if (!value) return "Please enter your name.";
            if (value.length < 2) return "Name must contain at least 2 characters.";
            if (value.length > CONTACT_LIMITS.name) return "Name cannot exceed 100 characters.";
            if (value.includes("\r") || value.includes("\n") || value.includes("\0")) return "Please enter your name on one line.";
            break;

        case "email":
            if (!value) return "Please enter your email address.";
            if (value.length > CONTACT_LIMITS.email) return "Email cannot exceed 254 characters.";
            if (!isValidEmail(value)) return "Please enter a valid email address (e.g. name@example.com).";
            break;

        case "subject":
            if (!value) return "Please enter a subject.";
            if (value.length > CONTACT_LIMITS.subject) return "Subject cannot exceed 150 characters.";
            if (value.includes("\r") || value.includes("\n") || value.includes("\0")) return "Please enter the subject on one line.";
            break;

        case "message":
            if (!value) return "Please enter your message.";
            if (value.length > CONTACT_LIMITS.message) return "Message cannot exceed 5,000 characters.";
            break;
    }

    return undefined;
}

export function validateContact(values: ContactValues): ContactErrors {
    const errors: ContactErrors = {};

    for (const field of CONTACT_FIELDS) {
        const error = validateContactField(field, values[field]);

        if (error) errors[field] = error;
    }

    return errors;
}
