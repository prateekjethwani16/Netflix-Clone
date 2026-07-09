import React from 'react'



export default function Mp2(props) {
    const imgstyle={
        width:"17vw"

        

    }
    const divstyle = {
  display: "flex",
  gap: "20px",
  overflowX: "auto",
  
};

  return (
    <div style={{marginLeft:"30px"}}>
        <h6><p style={{color:"white" , fontSize:"20px"}}>{props.heading}</p></h6>
        <div className="movie-row" style={divstyle}>
            {props.genre.map(function(elem){
                return <a href={elem.trailer} target='_blank'><img src={elem.img} style={imgstyle}/></a>
            })
                
            }
            

        </div>
      
    </div>
  )
}
