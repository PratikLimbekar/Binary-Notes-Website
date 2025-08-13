import { get, set } from 'mongoose';
import Convo from '../components/chat/convo';
import Footer from '../components/universal/footer';
import Navbar from '../components/universal/navbar';
import { useEffect, useState } from 'react';
import './chat.css';


export function Chat() {
    const [chats, setChats] = useState([]);
    const [input, setInput] = useState("");
    const [result, setResult] = useState(null);

    useEffect(() => {
        const getChatLogs = async () => {
            try {
                const response = await fetch('http://localhost:4000/chat/store', { method: "get" });
                const result = await response.json();
                setChats(result.data);
            } catch (e) {
                console.error("fetch error: ", e);
            }
        }
        getChatLogs();
}); 
    
    const handleSendInput = async () => {

        let output;
        try {
            output = await fetch(
                'http://localhost:4000/send-ai-input', {
                method: "post",
                body: JSON.stringify({ input: input }),
                headers: {
                    'Content-Type': 'application/json'
                }
            }
            )
        } catch (e) {
            console.log("error: ", e.message);
        }
        setResult(await output.json());
        if (result) {
            try {
            await fetch(
                'http://localhost:4000/chat/store', {
                method: "post",
                body: JSON.stringify({ input: input, output: result.response }),
                headers: {
                    'Content-Type': 'application/json'
                }
            }
            )
        } catch (e) {
            console.log("error: ", e.message);
        }
            setInput("");
        }
    }

    const convo = chats.toReversed().map((item => 
        <Convo key={item.id} input = {item.input} result={item.output}></Convo>
    ));

    return (
        <>
            <Navbar></Navbar>
            <div className='chat'>
                <div className='conversation'>
                    <div className='convo'>
                        {convo}
                    </div>
                </div>
                <div className='question'>
                    {/* Hello, Binary here! */}
                    <div className='query-div'>
                        <input type='textarea' id='query' autoFocus onChange={(e) => setInput(e.target.value)}
                            placeholder='Ask Binary'>
                        </input>
                        <button id='send-query' onClick={handleSendInput}>Submit</button>
                    </div>
                </div>
            </div>
            <br></br>
            <Footer></Footer>
        </>
    );
}

export default Chat;