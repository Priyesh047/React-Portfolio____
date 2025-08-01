import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import TickPic from '../assets/checkmark.png'
import HtmlPic from '../assets/html-5.png'
import CssPic from '../assets/css-3.png'
import JsPic from '../assets/js.png'
import jQuerPic from '../assets/social.png'
import ReactPic from '../assets/science.png'
import GsapPic from '../assets/GSAPpppp.png'
import GithubPic from '../assets/github.png'

import '../cssContainer/skill.css'



const Skill = () => {

  const h2Ref = useRef();
  const pRef = useRef(); 

    useGSAP(() => {
      gsap.from(h2Ref.current, {
        x: -150,
        opacity: 0,
        duration: 1.99,
  
      })
    })
 
 useGSAP(() => {
      gsap.from(pRef.current, {
        x: 500,
        opacity: 0,
        duration: 1.99,
        ease:"power2.out"
  
      })
    })

  return (
    <div id='parent'>

      <main>
        <div id="skill-heading">
          <h2 ref={h2Ref}>my development toolbox</h2>
          <p ref={pRef}>These are the core technologies I use to
            design, build, and improve modern web experiences.
          </p>
        </div>
        <div id="grid-container">
          <div id="cart">
            <img id='tickMark' src={TickPic} alt="tick" />
            <img id='logo' src={HtmlPic} alt="logo" />
            <h2>HTML</h2>
          </div>
          
          <div id="cart">
            <img id='tickMark' src={TickPic} alt="tick" />
            <img id='logo' src={CssPic} alt="logo" />
            <h2>CSS</h2>
          </div>

          <div id="cart">
            <img id='tickMark' src={TickPic} alt="tick" />
            <img id='logo' src={JsPic} alt="logo" />
            <h2>JavaScript</h2>
          </div>

          <div id="cart">
            <img id='tickMark' src={TickPic} alt="tick" />
            <img id='logo' src={GsapPic} alt="logo" />
            <h2>GSAP</h2>
          </div>

          <div id="cart">
            <img id='tickMark' src={TickPic} alt="tick" />
            <img id='logo' src={ReactPic} alt="logo" />
            <h2>REACT</h2>
          </div>

          <div id="cart">
            <img id='tickMark' src={TickPic} alt="tick" />
            <img id='logo' src={jQuerPic} alt="logo" />
            <h2>JQuery</h2>
          </div>

          <div id="cart">
            <img id='tickMark' src={TickPic} alt="tick" />
            <img id='logo' src={GithubPic} alt="logo" />
            <h2>GitHub</h2>
          </div>

        </div>
      </main>

    </div>
  )
}
export default Skill;
