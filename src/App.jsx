import './App.css'
import Raj from './assets/Raj ai.png'
import { CiMicrophoneOn } from "react-icons/ci";
import { Datacontext } from './context/UserContext';
import { useContext } from 'react';
import speakimg from './assets/speak.gif';
import aigif from './assets/aiVoice.gif';

function App() {
  const { recognition, Speaking, setspeaking, prompt, setprompt, Listening, response } = useContext(Datacontext);

  return (
    <div className='main'>
      <img src={Raj} alt="" id='raj' />
      <span>I'm Raj, Your Advanced Virtual Assistant </span>
      {Listening && <div className="Listening-text">🎤 Listening...</div>}

      {!Speaking?

      <button onClick={() => {
        setprompt("Listening...");
        setspeaking(true);
        recognition.start()}}>
          Talk to Raj<CiMicrophoneOn/>

</button>
:
<div className='response'>
  {!response? 
  <img src={speakimg} alt="" id='speakimg' /> 
  :
  <img src={aigif} alt="" id='aigif' />}
  
  <p>{prompt}</p>
</div>
}
    </div>
  )
}

export default App
