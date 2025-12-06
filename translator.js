import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

function Translator() {
  let [text, setText] = useState("");
  let [fromLang, setFromLang] = useState("en");
  let [toLang, setToLang] = useState("hi");
  let [output, setOutput] = useState("");
 let [history, sethistory] = useState(() => {
  let saved = localStorage.getItem("history");
  return saved ? JSON.parse(saved) : [];
});

useEffect(() => {
  localStorage.setItem("history", JSON.stringify(history));
}, [history]);




  
  
 


  let handleSwap = () => {
    let temp = fromLang;
    setFromLang(toLang);
    setToLang(temp);
  };



  let handleTranslate = async () => {
    if (!text) return;
   

    try {
      const response = await axios.get("https://api.mymemory.translated.net/get", {
        params: {
          q: text,
          langpair: `${fromLang}|${toLang}`
        },
      });

      if (response.data && response.data.responseData) {
        let translated=response.data.responseData.translatedText;
        setOutput(translated);
        sethistory((prev)=>[
          ...prev,
          {from:text, to:translated,fromLang,toLang}
        ])
      } else {
        setOutput("Translation not found in response");
      }
    } 
    catch (error) {
      console.error("Error during translation request:", error);
      setOutput("Error: Translation failed.");
    }
  };



  let handleSpeak = () => {
    if (!output) return;

    const langMap = {
      en: "en-US",
      hi: "hi-IN",
      te: "te-IN",
      ta: "ta-IN"
    };

    let utterance = new SpeechSynthesisUtterance(output);
    utterance.lang = langMap[toLang] || "en-US";
    window.speechSynthesis.speak(utterance);
  };


  return (
    <div className="flex flex-col items-center mt-12">
      <h1 className="text-3xl font-bold mb-6">Text Translator</h1>

      <textarea
        className="w-96 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-indigo-500 mb-4"
        rows="4"
        placeholder="Type text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />


   

      <div className="flex gap-4 mb-4">
        <select
          className="p-2 rounded-lg border border-gray-300"
          value={fromLang}
          onChange={(e) => setFromLang(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="te">Telugu</option>
          <option value="ta">Tamil</option>
        </select>




        <button onClick={handleSwap} className="px-6 rounded-full bg-gray-200 hover:bg-gray-500">🔄</button>




        <select
          className="p-2 rounded-lg border border-gray-300"
          value={toLang}
          onChange={(e) => setToLang(e.target.value)}
        >

          <option value="hi">Hindi</option>
          <option value="te">Telugu</option>
          <option value="ta">Tamil</option>
          <option value="en">English</option>
        </select>


      </div>




      <button
        onClick={handleTranslate}
        disabled={!text}
        className={`px-6 py-2 rounded-lg text-white ${!text
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-indigo-600 hover:bg-indigo-700"
          }`}
      >
        Translate
      </button>





      {output && (
        <div className="mt-6 bg-white p-4 rounded-lg shadow-md w-96">
          <p className="text-gray-700 font-medium">{output}</p>

           <button
            onClick={handleSpeak}
            className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-500 mt-3 hover:text-white"
          >
            🔊 Speak
          </button>
        </div>
      )}
      {history.length>0 && (
        <div className="mt-8 w-96">
          <h2 className="text-xl font-bold mb-2">Translation History</h2>
          <ul className="space-y-2 ">
             {history.map((h,i)=>(
              <li key={i} className="p-3 bg-gray-100 rounded shadow text-sm">
                 <p>
                  <b>{h.fromLang} :</b> {h.from}
                 </p>
                 <p className="mt-3">
                   <b>{h.toLang} :</b> {h.to}
                 </p>
              </li>
          ))}
          </ul>
        </div>
      )}
    </div>
  );

 
}




export default Translator;
