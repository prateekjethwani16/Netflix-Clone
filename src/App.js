import logo from './logo.svg';
import './App.css';
import About from './Components/About';
import Profiles from './Components/Profiles';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Mp1 from './Components/Mp1';


function App() {
  document.body.style.backgroundColor="black";
  document.body.margin="0px";
  document.body.padding="0px";
  document.body.overflowX="hidden";

  

  return (
   <>
   <Router>
    <Routes>
    <Route path="/" element={<About/>}/>
    <Route path="/select" element={<Profiles/>}/>
    <Route path="/select/home" element={<Mp1/>}/>
    
    </Routes>


   </Router>
   
   
   
   </>
  );
}

export default App;
