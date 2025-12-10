import {createContext, useState} from 'react';
import main from '../gemini';
export const Datacontext = createContext();

function UserContext({ children }) {
    const[Speaking, setspeaking] = useState(false);
    const [prompt, setprompt] = useState(null);
    const [Listening, setListening] = useState(false);
    const [response, setResponse] = useState(false);




    function speak(text) {
        console.log("Speaking:", text); 

        const speakNow = () => {  
        const voices = window.speechSynthesis.getVoices(); 
           if (!voices.length) {
            console.warn("Voices not loaded yet.");
            return;
        }

        const speech = new SpeechSynthesisUtterance(text);
        speech.volume = 1; 
        speech.rate = 1;
        speech.pitch = 1;
        speech.lang = 'en-US'; 
        
        
        const preferred = voices.find(v => v.lang === 'en-US');
        if (preferred) {speech.voice = preferred;
         console.log("Using voice:", preferred.name);
         } else {
            console.warn("Preferred voice not found.");
        }

        window.speechSynthesis.speak(speech);
    }
    if (window.speechSynthesis.getVoices().length === 0) {
        console.log("Voices not loaded yet, waiting...");
        window.speechSynthesis.onvoiceschanged = speakNow;
    } else {
        speakNow();
    }
}

    

    async function airesponse(prompt) {
        try{
        console.log("Prompt received:", prompt);
        const text = await main(prompt);
        let newText = text;

    const builtYouRegex = /who.*(built|made|created).*you/i;
   const whatYouThinkRegex = /what.*(do you|d'you).*think.*about.*me/i;


    if (builtYouRegex.test(prompt)) {
      const responses = [
        "Ms. Prabha is my creator.",
        "I was proudly built by Ms. Prabha.",
        "All credits go to Ms. Prabha — she built me!",
        "Ms. Prabha crafted me with care and code.",
        "Ms. Prabha is the mastermind behind me!"
      ];
      
      newText = responses[Math.floor(Math.random() * responses.length)];
    } else if (whatYouThinkRegex.test(prompt)) {
       
        newText ="kokil kanth apsara ho tum meri Prabha";
        
    } else {
      
      newText = text
        .replace(/google/gi, "Ms. Prabha")
        .replace(/\*/g, "");
    }


         if (typeof text === 'string' && text.trim() !== '') {
        setprompt(newText);
        speak(newText);
        setResponse(true);
        setTimeout(() => {
        setspeaking(false);
        }, 8000); 
        
    }
  }
    catch (error){
        console.error("Error in airesponse:", error);
        const fallback = "Sorry, I couldn't get a response.";
        setprompt(fallback);
        speak(fallback);
        setTimeout(() => {
            setspeaking(false);
        }, 4000);
    }}

    let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    let recognition = new speechRecognition();

    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
        console.log("Listening...");
        setListening(true);
    }
    recognition.onend = () => {
        setListening(false); 
    };

    recognition.onresult=(e) => {
        let currentIndex = e.resultIndex;
        let transcript = e.results[currentIndex][0].transcript;
        setprompt(transcript);
        takeCommand(transcript.toLowerCase());
}
    recognition.onerror = (e) => {
        console.error("Error occurred in recognition:", e.error);
        setListening(false);
        
    }
    function takeCommand(command){
        if (command.includes("open") && command.includes("youtube")) {
            window.open("https://www.youtube.com/", "_blank");
            speak("Opening YouTube for you.");
            setResponse(true);
            setprompt("Opening YouTube for you.");
            setTimeout(() => {
            setspeaking(false);
        }, 4000)
    }else if (command.includes("open") && command.includes("google")) {
            window.open("https://www.google.com/", "_blank");
            speak("Opening Google for you.");
            setResponse(true);
            setprompt("Opening Google for you.");
            setTimeout(() => {
            setspeaking(false);
        }, 4000)

    }else if (command.includes("date")){
        const date = new Date().toLocaleTimeString(undefined,
            { day: 'numeric', month: 'short', year: 'numeric' });
            speak(`Today's date is ${date}`);
            setResponse(true);
            setprompt(`Today's date is ${date}`);
            setTimeout(() => {
                setspeaking(false);
            }, 4000);
    }
    else{
       airesponse(command); 
    }
    
}


    let value ={
        recognition,
        airesponse,
        speak,
        Speaking,
        setspeaking,
        prompt,
        setprompt,
        Listening,
        setListening,
        response,

    }
  return (
    <div>
        <Datacontext.Provider value={value}>
            {children}
        </Datacontext.Provider>
    </div>
  );
}

export default UserContext;
