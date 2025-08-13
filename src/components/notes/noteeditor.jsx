import './noteeditor.css';

export function NoteEditor(props) {
    return(
    <div className='editor'>
        <textarea value={props.text}></textarea>
        <button onClick={props.onShow}>Close </button>
    </div>
    );
}

export default NoteEditor;