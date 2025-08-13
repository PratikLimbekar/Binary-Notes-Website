import './convo.css';

// export function Convo( {input_output} ) {
//     const convo = input_output.map(oneconvo=>
//         <div className='oneconvo'>
//             <div className='userinput'>
//                 {oneconvo.user}
//             </div>
//             <div className='botoutput'>
//                 {oneconvo.binary}
//             </div>
//         </div>
//             );

//     return(
//         <div className='convo'>
//             {convo}
//         </div>
//     );
// }

// export default Convo;

export function Convo(props) {


    return (
        <>
            <div className='oneconvo'>
                <div className='userinput'>
                    {props.input}
                </div>
                <div className='botoutput'>
                    {props.result ? props.result : "Ask Binary..."}
                </div>
            </div></>
    );
}

export default Convo;