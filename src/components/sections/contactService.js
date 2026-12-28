const contactEndpoint = import.meta.env.VITE_CONTACT_API_URL;
const isLocalEndpoint = contactEndpoint
    ? /^(https?:\/\/)?(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(contactEndpoint)
    : false;
const useNetlifyForms = !import.meta.env.DEV && (!contactEndpoint || isLocalEndpoint);

export async function sendContactForm(payload) {
    let response;

    try {
        if (useNetlifyForms) {
            const formData = new URLSearchParams({
                "form-name": "contact",
                ...payload,
            });

            response = await fetch("/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: formData.toString(),
            });

            if (!response.ok) {
                throw new Error("Netlify could not receive the contact form submission.");
            }

            return "success";
        }

        response = await fetch(contactEndpoint || "/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });
    } catch {
        throw new Error(
            useNetlifyForms
                ? "Unable to send the message through Netlify Forms. Please try again later."
                : "Cannot reach the Node backend. Start the API server and verify VITE_CONTACT_API_URL.",
        );
    }

    const responseText = (await response.text()).trim();

    if (!response.ok) {
        if (!responseText && response.status >= 500) {
            throw new Error("Backend error: contact API is unavailable or misconfigured. Check your Node server and endpoint URL.");
        }

        throw new Error(responseText || "There was an error submitting the form. Please try again later.");
    }

    return responseText;
}