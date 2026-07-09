import React from 'react'



export default function Mp2(props) {
    const imgstyle={
        width:"17vw"

        

    }
    const divstyle={
        display:"flex",
        gap:"20px",
        overflowX: "hidden",
        

    }
  return (
    <div style={{marginLeft:"30px"}}>
        <h6><p style={{color:"white" , fontSize:"20px"}}>{props.heading}</p></h6>
        <div style={divstyle}>
            <img src={props.img1} style={imgstyle}/>
            <img src={props.img2} style={imgstyle}/>
            <img src={props.img3} style={imgstyle}/>
            <img src={props.img4} style={imgstyle}/>
            <img src={props.img5} style={imgstyle}/>
            <img src={props.img6} style={imgstyle}/>

        </div>
      
    </div>
  )
}
