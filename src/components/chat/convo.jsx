import './convo.css';

export function Convo( {input_output} ) {
    const convo = input_output.map(oneconvo=>
        <div className='oneconvo'>
            <div className='userinput'>
                {oneconvo.user}
            </div>
            <div className='botoutput'>
                {oneconvo.binary}
            </div>
        </div>
            );

    return(
        <div className='convo'>
            {convo}
        </div>
    );
}

export default Convo;