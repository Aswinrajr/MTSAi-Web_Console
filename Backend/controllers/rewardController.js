const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/mockData.json');

const getDb = () => {
    try {
        return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
    } catch (error) {
        return [];
    }
};

const saveDb = (data) => {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

const maskPII = (record) => {
    if (!record || !record.mobile) return record;
    return { ...record, mobile: `XXXXXX${record.mobile.slice(-4)}` };
};


const matchesSearchQuery = (record, query) => {
    const searchString = query.toLowerCase();
    return (
        record.ticketId.toLowerCase().includes(searchString) ||
        record.rewardId.toLowerCase().includes(searchString) ||
        record.mobile.endsWith(searchString) ||
        record.commuterName.toLowerCase().includes(searchString)
    );
};

exports.search = async (req, res) => {
    try {
        const { query, limit, startDate, endDate } = req.query;
        let data = getDb();

        if (startDate || endDate) {
            data = data.filter(item => {
                const time = new Date(item.lastUpdated || item.history[0]?.timestamp).getTime();
                const start = startDate ? new Date(startDate).getTime() : 0;
                const end = endDate ? new Date(endDate).getTime() : Infinity;
                const adjustedEnd = endDate ? (end + 86400000) : Infinity;
                return time >= start && time <= adjustedEnd;
            });
        }

        if (!query) {
            return res.json(data.slice(0, limit ? parseInt(limit) : 100).map(maskPII));
        }

        const filtered = data.filter(record => matchesSearchQuery(record, query));

        res.json(limit ? filtered.slice(0, parseInt(limit)).map(maskPII) : filtered.map(maskPII));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        const data = getDb();
        const record = data.find(record => record.rewardId === id);

        if (!record) return res.status(404).json({ message: 'Record not found' });
        res.json(maskPII(record));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.retry = async (req, res) => {
    try {
        const { id } = req.params;
        const data = getDb();
        const index = data.findIndex(record => record.rewardId === id);

        if (index === -1) return res.status(404).json({ message: 'Record not found' });

        const oldStatus = data[index].status;
        data[index].status = 'Pending';
        data[index].history.push({
            event: 'Manual Retry',
            timestamp: new Date().toISOString(),
            actor: 'Admin',
            details: `From ${oldStatus} to Pending`
        });

        saveDb(data);
        res.json({ message: 'Retry initiated', updatedRecord: data[index] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { note } = req.body;

        if (!note) return res.status(400).json({ message: 'Note required' });

        const data = getDb();
        const index = data.findIndex(record => record.rewardId === id);

        if (index === -1) return res.status(404).json({ message: 'Record not found' });

        data[index].notes.push({
            content: note.trim(),
            timestamp: new Date().toISOString(),
            author: 'Admin'
        });

        data[index].history.push({
            event: 'Note Added',
            timestamp: new Date().toISOString(),
            actor: 'Admin'
        });

        saveDb(data);
        res.json({ message: 'Note saved', updatedRecord: data[index] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getStats = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        let data = getDb();

        if (startDate || endDate) {
            data = data.filter(item => {
                const time = new Date(item.lastUpdated || item.history[0]?.timestamp).getTime();
                const start = startDate ? new Date(startDate).getTime() : 0;
                const end = endDate ? new Date(endDate).getTime() : Infinity;
                const adjustedEnd = endDate ? (end + 86400000) : Infinity;
                return time >= start && time <= adjustedEnd;
            });
        }



        const stats = {
            totalVolume: data.length,
            disbursed: data.filter(record => record.status === 'Settled').length,
            queued: data.filter(record => record.status === 'Pending').length,
            failed: data.filter(record => record.status === 'Failed').length,
            flagged: data.filter(record => record.status === 'Under Review').length,
            disbursedAmount: data.filter(record => record.status === 'Settled').reduce((total, current) => total + current.rewardAmount, 0)
        };

        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.toggleReview = async (req, res) => {
    try {
        const { id } = req.params;
        const data = getDb();
        const index = data.findIndex(record => record.rewardId === id);

        if (index === -1) return res.status(404).json({ message: 'Record not found' });

        const isReview = data[index].status === 'Under Review';
        data[index].status = isReview ? 'Pending' : 'Under Review';
        data[index].history.push({
            event: isReview ? 'Review Cleared' : 'Flagged',
            timestamp: new Date().toISOString(),
            actor: 'Admin'
        });

        saveDb(data);
        res.json({ message: 'Status updated', updatedRecord: data[index] });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};