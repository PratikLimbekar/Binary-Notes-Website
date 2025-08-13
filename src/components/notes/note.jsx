import { useState } from 'react';
import './note.css'
import NoteEditor from './noteeditor';

export function Note(props) {
    return(
        <>
        <div className='note'>
            <div className='note-text'>
                {props.text}
            </div>
            <div className='updateddate'>
                {props.updateddate}
            </div>
        </div>
        </>
    );
}


export default Note;