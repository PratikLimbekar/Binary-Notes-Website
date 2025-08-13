import Convo from '../components/chat/convo';
import Footer from '../components/universal/footer';
import Navbar from '../components/universal/navbar';
import './chat.css';

const inputoutput = [{
    id: 0,
    user: 'hi binaryaaaaaaaaaaaaa aaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaa aaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaa aaaaaaaaaaaaa a',
    binary: 'hi user'
}, {
    id: 1,
    user: 'hello binary',
    binary: 'hello user'
}, {
    id: 2,
    user: 'hello batata',
    binary: 'hello tamata'
}

]

export function Chat() {
    return(
        <>
        <Navbar></Navbar>
        <div className='chat'>
            <div className='conversation'>
                <Convo input_output={inputoutput}></Convo>
            </div>
            <div className='question'>
                {/* Hello, Binary here! */}
                <div className='query-div'>
                <input type='textarea' id='query' autoFocus
                placeholder='Ask Binary'>
                </input>
                <button id='send-query'>Submit</button>
                </div>
            </div>
        </div>
        <br></br>
        <Footer></Footer>
        </>
    );
}

export default Chat;