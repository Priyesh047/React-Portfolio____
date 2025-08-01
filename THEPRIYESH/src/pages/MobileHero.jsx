import React from 'react'
import { Typewriter } from "react-simple-typewriter";
import profile from "../assets/priyesh-image.jpeg";
import '../cssContainer/mobilehero.css'
const MobileHero = () => {
  return (
    <div>
      <div className="mobile-hero" id="MovileHero">
        <div className="chat-slide">
          <img src={profile} className="avatar" alt="Profile" />
          <div className="chat-bubble">
            <Typewriter
              words={[
                "Hey! I'm Priyesh 👋",
                "Web Developer | BCA Student",
                "LUKASHA Founder",
                "Web Stories"
              ]}
              loop
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </div>


        </div>
      </div>
    </div>
  )
}

export default MobileHero
