import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import Home from './home.js';
import Translator from './translator.js';
import Randomstring from './randomstring.js';


function Heading(){
    return(
      <nav className="bg-indigo-600 text-white p-4  flex justify-end gap-6">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        <Link to="/translator" className="hover:text-gray-300">Translator</Link>
        <Link to="/random" className="hover:text-gray-300">RandomString</Link>
      </nav>
    )
}

function App() {
  return (
     <BrowserRouter>
        
        <Heading/>
           <Routes>
               <Route path="/" element={<Home/>}/>
               <Route path="/translator" element={<Translator/>}/>
               <Route path="/random" element={<Randomstring/>}/>
           </Routes>
       

         

     </BrowserRouter>
  );
}

export default App;
