
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/songs', async (req, res) => {
    try {
        const url = 'https://itunes.apple.com/us/rss/topsongs/limit=10/json';

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Erreur lors de la récupération');
        }

        const data = await response.json();

        const songs = data.feed.entry.map(song => ({
            title: song['im:name'].label,
            artist: song['im:artist'].label,
           album: song['im:collection']?.label || 'Album non disponible'
        }));

        res.json(songs);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Impossible de récupérer les chansons' });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
