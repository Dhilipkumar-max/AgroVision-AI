import { useState, useEffect, useRef } from 'react';

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your AgroVision AI Assistant. You can speak to me in English or Tamil. Try saying "Log a neem oil treatment for Tomato Blight."' }
  ]);
  
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Initialize Web Speech API natively in the browser
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        setTranscript(finalTranscript || interimTranscript);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: textToSend }]);
    setTranscript("");

    const lowerText = textToSend.toLowerCase();
    let ruleBasedReply = null;

    // Rule-Based Chat Logic
    if (lowerText.match(/(hello|hi|hey|greetings)/)) {
      ruleBasedReply = "Hello there! How can I assist you with your farm today?";
    } else if (lowerText.match(/(weather|rain|temperature|forecast)/)) {
      ruleBasedReply = "The weather for your primary farm looks clear for the next 3 days, with a 20% chance of rain on Friday.";
    } else if (lowerText.match(/(disease|blight|neem|treatment|pest)/)) {
      ruleBasedReply = "I have logged a Neem Oil treatment for your crop. A reminder has been set for 7 days from now.";
    } else if (lowerText.match(/(price|marketplace|sell|tomato)/)) {
      ruleBasedReply = "The current average price for Tomatoes on the marketplace is $450 per ton. Would you like me to list your upcoming harvest?";
    } else if (lowerText.match(/(water|irrigation|moisture)/)) {
      ruleBasedReply = "Soil moisture is at 45% in Field A. I recommend turning on the drip irrigation for 2 hours this evening.";
    } else if (lowerText.match(/(harvest|yield|calendar)/)) {
      ruleBasedReply = "Your Sugarcane is scheduled for harvest in approximately 3 weeks. Estimated yield is looking very promising based on current satellite data.";
    }

    if (ruleBasedReply) {
       // Simulate a slight delay for realism
       setTimeout(() => {
         setMessages(prev => [...prev, { role: 'assistant', content: ruleBasedReply }]);
       }, 600);
       return;
    }
    
    // Fetch AI response from backend if no rule matched
    fetch('http://localhost:5000/api/v1/voice/command', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: textToSend, language: 'en' })
    })
    .then(res => {
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    })
    .then(data => {
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    })
    .catch(err => {
      setMessages(prev => [...prev, { role: 'assistant', content: "I didn't quite catch that. Could you repeat?" }]);
    });
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      if (transcript) handleSend(transcript);
    } else {
      setTranscript("");
      setIsListening(true);
      if (recognitionRef.current) {
        recognitionRef.current.start();
      } else {
        // Fallback for browsers without speech recognition
        setTranscript("Logging a neem oil treatment...");
        setTimeout(() => {
          setIsListening(false);
          handleSend("Logging a neem oil treatment...");
        }, 2000);
      }
    }
  };

  // Allow users to type as well
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && transcript) {
      if (isListening && recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      handleSend(transcript);
    }
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          🎙️ Voice Assistant
        </h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">Powered by Web Speech & RAG</span>
      </div>

      <div className="flex-1 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col overflow-hidden">
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
              <div className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                msg.role === 'user' 
                  ? 'bg-brand text-white rounded-br-none shadow-sm' 
                  : 'bg-gray-100 text-gray-800 rounded-bl-none shadow-sm'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
           <div className="relative flex items-center bg-white border border-gray-200 rounded-full shadow-sm px-4 py-2 focus-within:ring-2 focus-within:ring-brand/50 focus-within:border-brand transition-all">
             <input 
               type="text" 
               value={transcript}
               onChange={(e) => setTranscript(e.target.value)}
               onKeyDown={handleKeyDown}
               placeholder={isListening ? "Listening..." : "Type or speak your command..."}
               className="flex-1 bg-transparent border-none focus:outline-none text-gray-700 placeholder-gray-400"
             />
             <button 
               onClick={toggleListening}
               className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ml-2 flex-shrink-0 ${
                 isListening ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse shadow-md' : 'bg-gray-100 hover:bg-brand text-gray-500 hover:text-white'
               }`}
             >
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
               </svg>
             </button>
           </div>
        </div>
      </div>
    </div>
  );
}
