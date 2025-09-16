// Asynchronous function to validate an email address
async function validateEmail(email) {
    // Check if email exceeds maximum length (254 characters) or local part exceeds 64 characters
    if (email.length > 254 || email.split('@')[0].length > 64) {
        return false; // Return false if length constraints are violated
    }

    // Reject emails with consecutive dots in local part or domain (e.g., john..doe@domain.com)
    if (email.includes('..')) {
        return false; // Return false if consecutive dots are found
    }

    /* Regular expression for email validation:
     * - ^[a-zA-Z0-9]: Ensures local part starts with an alphanumeric character
     * - (?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?: Optionally allows dots, underscores, percent signs,
     *   plus signs, or hyphens in the middle, ending with an alphanumeric character
     * - @: Matches the literal @ symbol
     * - [a-zA-Z0-9]: Ensures domain starts with an alphanumeric character
     * - (?:[a-zA-Z0-9-]*[a-zA-Z0-9])?: Optionally allows hyphens in the middle, ending with
     *   an alphanumeric character
     * - \.: Matches the literal dot before the top-level domain
     * - [a-zA-Z]{2,}: Ensures top-level domain is at least 2 alphabetic characters
     */
    const re = /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.[a-zA-Z]{2,}$/;

    // Test the email against the regex and return false if it doesn't match
    if (!re.test(email)) {
        return false;
    }

    // Return true if all validation checks pass
    return true;
}

module.exports = validateEmail;