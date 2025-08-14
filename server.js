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
import ChatLog from './models/chatlogs.model.js';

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

//creating a new note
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

//getting all notes
app.get('/notes', async (req, res) => {
    try {
        const notes = await Note.find({}).sort({ _updatedAt: -1 });

        return res.status(200).json({
            success: true,
            data: notes
        });
    } catch (e) {
        console.log(e);
        res.status(500).send({ message: e.message });
    }
})

//sending chat logs to database
app.post('/chat/store', async (req, res) => {
    try {
        const chat = new ChatLog(req.body);
        let result = await ChatLog.create(req.body);
        res.status(200).json(result);
    } catch (e) {
        res.status(500).send({ message: e.message });
    }
});

//getting AI output from the AI server
app.post('/send-ai-input', async (req, res) => {
    try {
        const { input } = req.body;
        console.log(input);
        const airesponse = await fetch('http://127.0.0.1:8000/ai-response',
            {
                method: "post",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ input })
            }
        );
        const result = await airesponse.json();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
});

app.post('/ragdb/store', async (req, res) => {
    try {
        const { data } = req.body;
        console.log(data);
        const result = await fetch('http://127.0.0.1:8000/ragdb/store',
            {
                method: "post",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data })
            }
        );
        await result.json();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
});

//getting all chat logs from database
app.get('/chat/store', async (req, res) => {
    try {
        const chatlogs = await ChatLog.find({}).sort({ _updatedAt: -1 });
        return res.status(200).json({
            success: true,
            data: chatlogs
        });
    } catch (e) {
        console.log(e);
        res.status(500).send({ message: e.message });
    }
});

