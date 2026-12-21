require('dotenv').config();
const mongoose = require('mongoose');
const Moment = require('./models/Moment');

const moments = [
    {
        order: 1,
        title: 'Debuut bij de Rode Duivels',
        year: 2010,
        category: 'record',
        description: 'Als 16-jarige maakt Romelu Lukaku zijn debuut voor België tegen Kroatië.',
        stats: { caps: 1, goals: 0 },
    },
    {
        order: 2,
        title: 'Topscorer aller tijden',
        year: 2017,
        category: 'record',
        description: 'Met zijn 31e interlandgoal, de 1-0 tegen Japan, wordt Lukaku de topscorer aller tijden van België.',
        stats: { goals: 31 },
    },
    {
        order: 3,
        title: 'WK 2018: brons in Rusland',
        year: 2018,
        category: 'tournament',
        description: 'Vier doelpunten in de groepsfase en een derde plaats: het beste WK ooit voor België.',
    },
    {
        order: 4,
        title: 'EK 2020: vier goals',
        year: 2021,
        category: 'tournament',
        description: 'Lukaku scoort vier keer op het uitgestelde EK en leidt België naar de kwartfinale.',
    },
    {
        order: 5,
        title: 'Afscheid van de nummer 9',
        year: 2026,
        category: 'farewell',
        description: 'VUL AAN: het afscheid van Lukaku bij de Rode Duivels.',
    },
];

async function seed() {
    await mongoose.connect(process.env.MONGODB_URI);
    await Moment.deleteMany({});
    const result = await Moment.insertMany(moments);
    console.log(`${result.length} momenten toegevoegd`);
    await mongoose.disconnect();
}

seed().catch((err) => {
    console.error('Seed mislukt:', err.message);
    process.exit(1);
});