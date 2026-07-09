import React from 'react'
import nlogo from "./assets/images/logo.svg"
import friends from "./assets/images/friends6.jpg"
import flogo from "./assets/images/friends_logo5.svg"
import Mp2 from './Mp2'

import Dhurandar from "./assets/images/Dhurandar.png"
import CE from "./assets/images/ChennaiExpress.png"
import HNY from "./assets/images/HappyNewYear.png"
import KHNH from "./assets/images/KalHoNaHo.png"
import TJMM from "./assets/images/TJMM.png"
import YJHD from "./assets/images/YJHD.png"

import GaG from "./assets/images/GinnyGeorgia.png"
import GG from "./assets/images/GlimoireGirls.png"
import TS from "./assets/images/That90show.png"
import TO from "./assets/images/TheOffice.png"
import YS from "./assets/images/YS.png"
import XO from "./assets/images/XOkitty.png"






export default function Mp1() {
    const navbar={
        display:"flex",
        listStyleType:"none",
        gap:"2vw",
        width:"100%",
        margin:"0px",
        padding:"15px",
        position:"fixed",
          top:"0px",
           zIndex:"0",
           backgroundColor:"black",

        
        
    }
    const navbar1={
          marginLeft:"1vw",
          height:"8vh",
          width:"100vw",
        padding:"0px",
        margin:"0px",
        top:"0px",

          
          color:"white",
          fontSize:"14px",
          position:"fixed",
          zIndex:"4"
          

         
          
          
    }
    const play={
        backgroundColor:"white",
        color:"black",
        position:"absolute",
        top: "65vh",
    left: "3vw",
        zIndex:"2",
        height:"33px",
        width:"68px"
    }
  return (
    <div style={{margin:"0px" , padding:"0px", backgroundColor:"black"}}>
        <nav style={navbar1} >
            <ul style={navbar}>
            <li><img src={nlogo}/></li>
            <li>Home</li>
            <li>Shows</li>
            <li>Movies</li>
            <li>Popular</li>
         </ul>
        </nav>
    <img src={friends} style={{
  width: "100vw",
  height: "80vh",
  zIndex: "1",
  WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
  maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)"
}}/>
    <a href="https://www.youtube.com/watch?v=s2TyVQGoCYo&list=RDs2TyVQGoCYo&start_radio=1" target='_blank'><button style={play}><strong>Play</strong></button></a>
    <div style={{position:"absolute", top:"36vh",left:"3vw",width:"40vw"}}><img src={flogo} style={{ width:"30vw"}}/>
   <p style={{color:"white"}} >Friends is a popular American sitcom that aired from 1994 to 2004. The show follows six close friends — Rachel Green, Ross Geller, Monica Geller, Chandler Bing, Joey Tribbiani, and Phoebe Buffay — as they navigate life, love, careers, and friendship in New York City.</p>
      </div>
      <Mp2 heading={"Bollywood Blockbusters"} img1={Dhurandar} img2={CE} img3={YJHD} img4={TJMM} img5={KHNH} img6={HNY}/>
      <Mp2 heading={"US TV Comedies"} img1={GaG} img2={GG} img3={YS} img4={TS} img5={TO} img6={XO}/>
      
    </div>
  )
}
