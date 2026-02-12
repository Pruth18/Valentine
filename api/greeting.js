import { list } from '@vercel/blob';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { id } = req.query;

    if (!id || id.length < 4) {
        return res.status(400).json({ error: 'Valid ID is required' });
    }

    try {
        // Find the blob by prefix
        const { blobs } = await list({ prefix: `greetings/${id}.json` });

        if (!blobs.length) {
            return res.status(404).json({ error: 'Greeting not found' });
        }

        // Fetch the public blob content
        const response = await fetch(blobs[0].url);
        const data = await response.json();

        return res.status(200).json(data);
    } catch (error) {
        console.error('Retrieve error:', error);
        return res.status(500).json({ error: 'Failed to retrieve greeting' });
    }
}
