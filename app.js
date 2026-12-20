
const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const effects = {
    1: {
        name: 'Advanced Glow',
        url: 'https://textpro.me/free-advanced-glow-text-effect-873.html'
    },
    2: {
        name: 'Blackpink Logo',
        url: 'https://textpro.me/create-blackpink-logo-style-online-1001.html'
    }
};

// Health check
app.get('/health', (req, res) => {
    res.json({
        success: true,
        name: 'TextPro API',
        status: 'online'
    });
});

// Available effects
app.get('/effects', (req, res) => {
    res.json({
        success: true,
        effects: Object.entries(effects).map(([id, effect]) => ({
            id: Number(id),
            name: effect.name
        }))
    });
});

// Generate text effect
app.get('/textpro', async (req, res) => {
    const number = Number(req.query.number);
    const text = req.query.text;

    if (!Number.isInteger(number) || !effects[number]) {
        return res.status(400).json({
            success: false,
            message: 'Invalid effect number. Available effects: 1, 2.'
        });
    }

    if (typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Please provide text.'
        });
    }

    if (text.length > 100) {
        return res.status(400).json({
            success: false,
            message: 'Text must not exceed 100 characters.'
        });
    }

    try {
        const effect = effects[number];

        const response = await axios.post(
            effect.url,
            new URLSearchParams({
                text: text.trim()
            }),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'User-Agent': 'Mozilla/5.0'
                },
                timeout: 15000,
                maxRedirects: 5,
                responseType: 'text'
            }
        );

        res.json({
            success: true,
            effect: effect.name,
            message: 'Upstream request completed.',
            contentType: response.headers['content-type'] || 'unknown',
            result: response.data
        });

    } catch (error) {
        console.error('TextPro error:', error.message);

        res.status(502).json({
            success: false,
            message: 'Unable to process request through TextPro.me.',
            error: error.code === 'ECONNABORTED'
                ? 'Request timeout'
                : 'Upstream service error'
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found.'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`TextPro API running on port ${PORT}`);
});
