const fs = require('fs');
const path = require('path');
const https = require('https');

// Read .env.local
const envPath = path.join(__dirname, '../../.env.local');
let apiKey = '';

try {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
    if (match) {
        apiKey = match[1].trim();
    }
} catch (error) {
    console.error('Error reading .env.local:', error);
    process.exit(1);
}

if (!apiKey) {
    console.error('API Key not found in .env.local');
    process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https.get(url, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            if (json.error) {
                console.error('API Error:', json.error);
            } else {
                fs.writeFileSync(path.join(__dirname, '../../models.json'), JSON.stringify(json, null, 2));
                console.log('Models written to models.json');
            }
        } catch (e) {
            console.error('Error parsing JSON:', e);
            console.log('Raw response:', data);
        }
    });

}).on('error', (err) => {
    console.error('Request Error:', err);
});
