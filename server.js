require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// middlewares
app.use(express.json());
app.use(cors());

// routes
const authRoutes = require('./routes/auth');
const spotifyRoutes = require('./routes/spotify');
const roastRoutes = require('./routes/roast');

app.use('/api/auth', authRoutes);
app.use('/api/spotify', spotifyRoutes);
app.use('/api/roast', roastRoutes);

// test route
app.get('/', (req, res) => {
    res.send('spotify roast api is running!');
});


// start server and connect db
const start = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('connected to mongodb!');

        app.listen(process.env.PORT, () => {4
            console.log('the server is running on port ' + process.env.PORT);
        })
    } catch(error){
        console.error(error);
    }
}

start();