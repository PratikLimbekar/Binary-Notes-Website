// const express = require('express')
// const app = express()
// const port = 4000
// const mongoose = require('mongoose')
// const User = require('./models/user.model.js');
// app.use(express.urlencoded({extended: false}));//so that forms work (url through data sending)
// app.use(express.json()); //imp for sending and receiving json

// app.get('/', (req, res) => {
//     res.send('Hello World')
// });

// app.get('/user/data', async (req, res) => {
//     try {
//        const users = await User.find({});
//        res.status(200).json(users);
//     } catch (error) {
//         res.status(500).json({message: error.message});
//     }
// })

// app.post('/user/data', async (req, res) => {
//     try {
//         const user = await User.create(req.body);
//         res.status(200).json(user);
//     } catch (error) {
//         res.status(500).json({message: error.message});
//     }
// });


// mongoose.connect()
// .then(() => {
//     console.log("Database connected");
//     app.listen(port, () => {
//     console.log('Server started.')
// });

// }).catch(() => {
//     console.log('Connection failed!');
// });

// require('dotenv').config()
import * as dotenv from 'dotenv';
dotenv.config();

// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');


import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
const app = express();

const port = 4000;
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));

const REACT_APP_MONGODB_API = process.env.REACT_APP_MONGODB_API;

import Note from './models/notes.model.js';

mongoose.connect(REACT_APP_MONGODB_API).then(() => {
    console.log('Database connected!');
    app.listen(port, () => {
        console.log('Server started');
    });
}).catch(() => {
    console.log('Connection failed.');
})

app.get('/', (req, res) => {
    res.send("Workign");
})

app.post('/newnote', async (req, res) => {
    try {
        const note = new Note(req.body);
        let result = await Note.create(req.body);
        res.status(200).json(result);
        // res.status(201).send(result);
    } catch (e) {
        response.status(500).send({ message: e.message });
    }
});

app.get('/newnote', async (req, res) => {
    res.send("Newnote server");
})

app.get('/notes', async (req, res) => {
    try {
        const notes = await Note.find({}).sort({_updatedAt: -1});

        return res.status(200).json({
            success: true,
            data: notes
        });
    } catch (e) {
        console.log(e);
        res.status(500).send({ message: e.message });
    }
})

