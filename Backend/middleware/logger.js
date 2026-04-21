
const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method.padEnd(7);
    const url = req.originalUrl;
    
    console.log(`[${timestamp}] ${method} ${url}`);
    
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        console.log(`  └─ Served in ${duration}ms with status ${res.statusCode}`);
    });

    next();
};

module.exports = requestLogger;
