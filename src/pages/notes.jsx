import './notes.css';
import Navbar from '../components/universal/navbar';
import NewNote from '../components/notes/newnote';
import Note from '../components/notes/note';
import Footer from '../components/universal/footer';
import { useEffect, useState } from 'react';
import NoteEditor from '../components/notes/noteeditor';

import mongoose from 'mongoose';

export function Notes() {
    const [viewnote, setViewNote] = useState(null);
    const [Data, setData] = useState([]);

    useEffect(() => {
        console.log('starting')

        const getNotes = async () => {
            try {
                const response = await fetch('http://localhost:4000/notes', { method: "get" })

                const result = await response.json();
                setData(result.data);
            }
            catch (e) {
                console.error("fetch error: ", e);
            }
        }
        getNotes();
        console.log("running get ntoes");

    }, [])

    const JSONDataTemplate = {
        id: "x",
        note: "",
        createdAt: "",
        updatedAt: "",
        _v: 0
    }

    // const notes = Data.map(item => 
    // {item.note}
    // )

    useEffect(() => {
        console.log("Updated Data: ", Data);
    }, [Data]);

    let notes;

    notes = Data.toReversed().map(item =>
                <Note id = {item.id} text={item.note} updateddate={item.updatedAt}></Note>);


    return (
        <>
            <Navbar></Navbar>
            <div className='notes-page'>
                <h1 className='welcome-text'> Welcome to Binary Notes </h1>
                <NewNote></NewNote>
                <br></br>
                <div className='old-notes'>
                    {notes}
                </div>
            </div>
            <br></br>
            <Footer></Footer>
        </>
    );
}

export default Notes;