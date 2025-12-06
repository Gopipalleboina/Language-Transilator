import { useCallback, useEffect, useState } from "react";

function Randomstring(){


    let [randomstr,setrandomstr]=useState("");


    let generatingstring=useCallback(()=>{
        let chars=
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        let result="";
        for(let i=0;i<8;i++){
           result+=chars.charAt(Math.floor(Math.random()*chars.length))
        }
        setrandomstr(result)
    },[])

    useEffect(()=>{
        if(randomstr){
            console.log("new random string generated : "+randomstr)
        }
    },[randomstr])





    return(
        <div className="flex flex-col items-center justify-center min-h-screen bg-grenn-100">
        
         <h1 className="text-3xl font-bold text-green-600 mb-4">Random String Generator</h1>
         <p className="text-gray-700">
            click the button to generate a string
         </p>
        <button onClick={generatingstring} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Generate</button>

        {
            (randomstr) && (
                <p className="mt-6 text-xl font-mono text-purple-600">{randomstr}</p>
            )
        }
        
        </div>
    )
}
export default Randomstring;
