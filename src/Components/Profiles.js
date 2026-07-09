import React, { useState, useEffect } from 'react'
import profile1 from "./assets/images/profile1.png"
import profile2 from "./assets/images/profile2.png"
import profile3 from "./assets/images/profile3.png"
import profile4 from "./assets/images/profile4.png"
import video1 from "./assets/videos/intro_video1.mp4"
import { Link } from 'react-router-dom'

export default function Profiles() {

  const [showProfiles, setShowProfiles] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProfiles(true);
    }, 4400); // video duration in ms

    return () => clearTimeout(timer);
  }, []);

  const imgstyle = {
    height: "10vw",
    width: "10vw"
  };

  const containerStyle = {
    backgroundColor: "black",
    width: "100vw",
    height: "100vh",
    textAlign: "center"
  };

  const videoStyle = {
    width: "100%",
    height: "100vh",
    objectFit: "cover",
    display: showProfiles ? "none" : "block"
  };

  const profilesStyle = {
    display: showProfiles ? "block" : "none",
    paddingTop: "23vh"
  };

  const rowStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "5vw"
  };

  return (
    <div style={containerStyle}>

      <video
        src={video1}
        autoPlay
        
        playsInline
        style={videoStyle}
      />

      <div style={profilesStyle}>
        <p style={{ color: "white", fontSize: "50px" }}>
          Who's Watching?
        </p>

        <div style={rowStyle}>
          <div><Link to={"\home"}><img src={profile1} style={imgstyle} /></Link><p style={{color:"grey", fontSize:"20px"}}>Profile 1</p></div>
          <div><Link to={"\home"}><img src={profile2} style={imgstyle} /></Link><p style={{color:"grey",  fontSize:"20px"}}>Profile 2</p></div>
          <div><Link to={"\home"}><img src={profile3} style={imgstyle} /></Link><p style={{color:"grey", fontSize:"20px"}}>Profile 3</p></div>
          <div><Link to={"\home"}><img src={profile4} style={imgstyle} /></Link><p style={{color:"grey", fontSize:"20px"}}>Profile 4</p></div>
        </div>
      </div>

    </div>
  )
}