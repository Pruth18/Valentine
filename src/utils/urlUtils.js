/**
 * URL utility helpers – building shareable links, parsing params, clipboard
 *
 * Strategy: pack {name, photo, message} into a JSON string, then base64-encode
 * the JSON and place it in the URL hash fragment (#).
 *
 * Benefits over query-param approach:
 *  - Hash fragments are never sent to the server → no 414 (URI Too Long) errors.
 *  - No URLSearchParams %-encoding bloat (base64 chars like + / = stay intact).
 *  - No + → space corruption that URLSearchParams introduces.
 */

/**
 * Build a greeting URL with name, photo (base64), and optional message.
 * Data is stored in the hash fragment as base64-encoded JSON.
 */
export function buildGreetingUrl(name, base64Photo, message) {
    const payload = { name, photo: base64Photo };
    if (message) payload.message = message;

    const json = JSON.stringify(payload);
    // btoa can only handle latin-1 characters. For unicode names/messages
    // we first encode to UTF-8 via encodeURIComponent + unescape.
    const encoded = btoa(unescape(encodeURIComponent(json)));

    const base = window.location.origin + window.location.pathname;
    return `${base}#${encoded}`;
}

/**
 * Parse greeting parameters from the current URL hash.
 * Returns { name, photo, message } or null if data is missing / invalid.
 */
export function parseGreetingParams() {
    const hash = window.location.hash.slice(1); // remove leading '#'
    if (!hash) return null;

    try {
        const json = decodeURIComponent(escape(atob(hash)));
        const data = JSON.parse(json);

        if (!data || !data.name) return null;

        return {
            name: data.name,
            photo: data.photo || null,
            message: data.message || null,
        };
    } catch {
        // Malformed hash — fall through to creation page
        return null;
    }
}

/**
 * Copy text to clipboard.  Returns true on success.
 */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            return true;
        } catch {
            return false;
        } finally {
            document.body.removeChild(textarea);
        }
    }
}

/**
 * Returns estimated URL byte-length.
 */
export function estimateUrlLength(url) {
    return new Blob([url]).size;
}

/**
 * Share helpers
 */
export function getWhatsAppShareUrl(url) {
    return `https://api.whatsapp.com/send?text=${encodeURIComponent('💕 I made this Valentine\'s Day greeting just for you!\n\n' + url)}`;
}

export function getTwitterShareUrl(url) {
    return `https://twitter.com/intent/tweet?text=${encodeURIComponent('💕 Happy Valentine\'s Day!')}&url=${encodeURIComponent(url)}`;
}

export function getFacebookShareUrl(url) {
    return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

export function getSmsShareUrl(url) {
    return `sms:?body=${encodeURIComponent('💕 I made this Valentine\'s Day greeting for you! ' + url)}`;
}

export function getEmailShareUrl(url) {
    return `mailto:?subject=${encodeURIComponent('💕 Happy Valentine\'s Day!')}&body=${encodeURIComponent('I made this special greeting just for you:\n\n' + url)}`;
}
