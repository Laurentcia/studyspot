// ./api/spots.js
const spotsData = require('../data/spots.json');

module.exports = (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    res.setHeader('Content-Type', 'application/json');

    const { url } = req;
    
    // Logika untuk Endpoint Detail: /api/spots/1
    if (url.includes('/api/spots/')) {
        const parts = url.split('/');
        const id = parseInt(parts[parts.length - 1]); 
        
        const spot = spotsData.find(s => s.id === id);

        if (spot) {
            res.status(200).json(spot);
        } else {
            res.status(404).json({ error: 'Spot not found' });
        }
        return;
    }

    // Logika untuk Endpoint List: /api/spots (default)
    res.status(200).json(spotsData);
};
