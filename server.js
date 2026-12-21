require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'THE NUMBER 9 API werkt' });
    app.use('/api/moments', require('./routes/moments'));
    app.use('/api/memories', require('./routes/memories'));
});

const PORT = process.env.PORT || 3000;

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Verbonden met MongoDB');
        app.listen(PORT, () => console.log(`Server draait op http://localhost:${PORT}`));
    })
    .catch((err) => console.error('Verbinding mislukt:', err.message));