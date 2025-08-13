import { useState } from 'react';
import './noteeditor.css';

export function NoteEditor(props) {
    const [text, setText] = useState(props.text || "");

    const handleTextChange = (e) => {
        setText(e.target.value);
    }

    return(
    <div className='editor'>
        <textarea value={text} onChange={handleTextChange}></textarea>
        <button>Close </button>
    </div>
    );
}

export default NoteEditor;