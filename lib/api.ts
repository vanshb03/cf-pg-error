import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * A helper to securely fetch data from our Cloudflare DB API Worker.
 * Automatically handles API Keys, base URLs, and parsing the Cloudflare context.
 */
export async function fetchFromDbApi(endpoint: string, options: RequestInit = {}) {
    const { env } = await getCloudflareContext({ async: true });
    const cfEnv = env as any;

    let rawApiUrl = (cfEnv.DB_API_URL as string) || 'http://localhost:8787';
    // Clean up trailing slashes so paths join smoothly
    rawApiUrl = rawApiUrl.replace(/\/gamertags\/?$/, '').replace(/\/$/, '');

    // Ensure endpoint starts with slash
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const apiUrl = `${rawApiUrl}${normalizedEndpoint}`;

    const apiKey = (cfEnv.DB_API_KEY as string) || '';

    const response = await fetch(apiUrl, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(apiKey ? { 'Authorization': `Bearer ${apiKey}` } : {}),
            ...options.headers,
        },
    });

    if (!response.ok) {
        const body = await response.text().catch(() => '');
        throw new Error(`DB API Error: ${response.status} ${response.statusText} for URL: ${apiUrl} - ${body}`);
    }

    return response.json();
}
