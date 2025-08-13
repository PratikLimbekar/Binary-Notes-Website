import './newnote.css';
import { motion } from 'framer-motion';
import { useState } from 'react';





export function NewNote() {
    const [note, setNote] = useState("");

    const handleOnSave = async (e) => {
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
    }
    return (
        <div className='newnote'>
            <textarea className='text-area' onChange={(e) => setNote(e.target.value)} name='newnote' placeholder='Take a new note...'
                rows={1}></textarea>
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