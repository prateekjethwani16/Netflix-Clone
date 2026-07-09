import React from 'react';
import './About_s.css';
import video1 from "./assets/videos/video1.m4v"
import nlogo from "./assets/images/logo.svg"
import { Link } from 'react-router-dom';
// Note: Ensure your CSS is imported in your App.js or a global index.css 
// to make the classNames work!

export default function About() {
  return (
    <div className="container">
      <div className="main">
        <nav>
          <span>
            <img src={nlogo} width="50" />
          </span>

          <div className="EGS">
            
            <button 
              style={{ 
                color: "white", 
                backgroundColor: "black", 
                height: "24px", 
                width: "100px", 
                border: "1px solid white", 
                borderRadius: "4px" 
              }}
            >
              English
            </button>

            <button className="red redb">Sign in</button>
          </div>
        </nav>

        <div className="box"></div>
        <div className="hero">
          <span><h1>Enjoy big Movies, Hit series and more from Rs 199.</h1></span>
          <span>Join today. Cancel anytime.</span>
          <span>Ready to watch? Enter your Email to create or restart your membership.</span>
          <div className="EGS">
            {/* Corrected: input is self-closing */}
            <input type="text" placeholder="Email Address" id="email" />
            <Link to={"/select"}><button className="red reda">Get Started &gt;</button></Link>
          </div>
        </div>
      </div>

      <div className="separation"></div>

      <section className="first">
        <div>
          <span><h1>Enjoy on your TV</h1></span><br />
          <span>Watch on smart TVs, PlayStation, Xbox, Chromecast,</span> <br />
          <span>Apple TV, Blu-ray players and more.</span>
        </div>
        <div className="secimg">
          <img 
            src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png" 
            alt="TV Frame" 
          />
          {/* Corrected: autoplay becomes autoPlay */}
          <video 
            src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-tv-in-0819.m4v" 
            autoPlay 
            loop 
            muted 
          />
        </div>
      </section>

      <div className="separation"></div>

      <section className="first second">
        <div className="secImg">
          <img 
            src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg"
            alt="Mobile Download"
          />
        </div>
        <div>
          <span><h1>Download your shows to watch offline</h1></span>
          <span>Save your favourites easily and always have something to watch.</span>
        </div>
      </section>

      <div className="separation"></div>

      <section className="first third">
        <div>
          <span><h1>Watch everywhere</h1></span><br />
          <span>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</span>
        </div>
        <div className="secimg">
          <img 
            src="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png" 
            alt="Device Frame" 
          />
          <video src={video1} autoPlay loop muted />
        </div>
      </section>

      <div className="separation"></div>

      <section className="first second">
        <div className="secImg">
          <img 
            src="https://occ-0-2849-3646.1.nflxso.net/dnm/api/v6/19OhWN2dO19C9txTON9tvTFtefw/AAAABVr8nYuAg0xDpXDv0VI9HUoH7r2aGp4TKRCsKNQrMwxzTtr-NlwOHeS8bCI2oeZddmu3nMYr3j9MjYhHyjBASb1FaOGYZNYvPBCL.png?r=54d"
            alt="Kids Profile"
          />
        </div>
        <div>
          <span><h1>Create profiles for kids</h1></span>
          <span>
            Send children on adventures with their favourite characters in a space made 
            just for them—free with your membership.
          </span>
        </div>
      </section>

      <div className="separation"></div>

      <section className="faqbox">
        <h1>Frequently Asked Questions</h1>
        <div className="ques">
          What is Netflix?
          <svg className="plus" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="white" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.001 5.00003V19.002" />
            <path d="M19.002 12.002L4.99998 12.002" />
          </svg>
        </div>
        <div className="ques">
          How much does Netflix cost?
          <svg className="plus" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="white" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.001 5.00003V19.002" />
            <path d="M19.002 12.002L4.99998 12.002" />
          </svg>
        </div>
        {/* ... and so on for other questions */}
      </section>
    </div>
  );
}