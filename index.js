const express = require('express');
const urlRoute = require('./routes/url')
const redirectRoute = require('./routes/redirect')
const { connectToMongoDB } = require('./connect')
require('dotenv').config();

const app = express();
app.use(express.json());
const PORT = 8000;

const mongoURL = process.env.MONGO_URL;

connectToMongoDB(mongoURL).then(() => { console.log('Database connected') })

app.use('/url', urlRoute);
app.use('/', redirectRoute);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

