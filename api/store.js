import { put } from '@vercel/blob';

export default async function handler(req, res) {
    // Only allow POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { name, photo, message } = req.body;

        if (!name || !photo) {
            return res.status(400).json({ error: 'Name and photo are required' });
        }

        // Generate a short unique ID (8 chars)
        const id = generateShortId();

        const blob = await put(
            `greetings/${id}.json`,
            JSON.stringify({ name, photo, message: message || '' }),
            {
                contentType: 'application/json',
                access: 'public',
                addRandomSuffix: false,
            }
        );

        return res.status(200).json({ id, blobUrl: blob.url });
    } catch (error) {
        console.error('Store error:', error);
        return res.status(500).json({ error: 'Failed to store greeting' });
    }
}

function generateShortId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
