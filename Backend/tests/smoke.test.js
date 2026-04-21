const http = require('http');
require('dotenv').config();

const API_BASE = process.env.BACKEND_API_URL

console.log('\n🚀 Starting Backend Smoke Tests...');

const checkEndpoint = (path, name, validator) => {
    http.get(`${API_BASE}${path}`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            try {
                const parsed = JSON.parse(data);
                if (validator(parsed)) {
                    console.log(`✅ ${name}: Passed`);
                } else {
                    console.error(`❌ ${name}: Validation failed`);
                }
            } catch (e) {
                console.error(`❌ ${name}: Response is not valid JSON`);
            }
        });
    }).on('error', () => {
        console.error(`❌ ${name}: Connection failed. Ensure backend is running on port 8080.`);
    });
};

checkEndpoint('/api/rewards/stats', 'Stats API', (data) => data.totalVolume === 22);
checkEndpoint('/api/rewards/search', 'Search API', (data) => Array.isArray(data) && data.length > 20);
checkEndpoint('/api/rewards/REW-5001', 'Detail API', (data) => data.rewardId === 'REW-5001');
