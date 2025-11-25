const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON bodies (if you send POST requests)
app.use(express.json());

// Function to generate a random 8-character alphanumeric string
function generateRandomId(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// The API Endpoint
app.all('/', (req, res) => {
    // We look for 'cmd' in the URL query (?cmd=...) or the body
    const command = req.query.cmd || req.body.cmd;

    console.log(`Received command: ${command}`);

    if (command === 'generate') {
        const randomString = generateRandomId(8);
        
        // Return JSON response
        return res.json({
            status: "success",
            command: command,
            answer: randomString
        });
    }

    // Default response if command is wrong or missing
    res.json({
        status: "waiting",
        message: "Send a command to get a result. Example: ?cmd=generate"
    });
});

app.listen(port, () => {
    console.log(`API Server running on port ${port}`);
});
