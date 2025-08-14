import './newnote.css';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function NewNote() {
    const [note, setNote] = useState("");
    const [ragToggle, setRagToggle] = useState(false);

    const handleRAGToggle = () => {
        setRagToggle(!ragToggle);
    }

    const handleOnSave = async (e) => {
        setNote("");
        e.preventDefault();
        console.log("Button clicked.");
        console.log(JSON.stringify({note}));
        let result;
        try {
            result = await fetch(
                'http://localhost:4000/newnote', {
                method: "post",
                body: JSON.stringify({ note }),
                headers: {
                    'Content-Type': 'application/json'
                }
            }
            )
        } catch (e) {
            console.log("error: ", e.message);
        }
        console.log("Fetched");
        result = await result;
        console.warn(result);
        if (result) {
            alert("Data saved successfully");
            setNote("");
        }

        if (ragToggle) {
            try {
                const result = await fetch(
                    'http://localhost:4000/ragdb/store', {
                    method: "post",
                    body: JSON.stringify({ data: note }),
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
                );   
            } catch (e) {
                console.log("RAG DB error: ", e.message);
            }
        }
    }
    return (
        <div className='newnote'>
            <textarea className='text-area' onChange={(e) => setNote(e.target.value)} name='newnote' placeholder='Take a new note...'
                rows={1}></textarea>
                
                <motion.div className='save' id={ragToggle ? 'rag-toggle' : 'rag-toggle-empty'}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleRAGToggle}
            >
                { ragToggle ? "RAG ON" : "RAG OFF" }
            </motion.div>
            <motion.div className='save'
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleOnSave}
            >
                Save
            </motion.div>
        </div>
    );
}

export default NewNote;