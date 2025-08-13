import { useState } from 'react';
import './note.css'

export function Note(props) {
    
    return(
        <>
        <div className='note' onClick={props.onOpen}>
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