
import React, { useLayoutEffect, useRef } from "react";

import gsap from 'gsap';
 
import "../cssContainer/home.css";
import Skill from './Skill';
import About from './About';
import Contact from './Contact';
import Footer from './Footer'; 
import MobileHero from "./MobileHero";
import { useNavigate } from 'react-router-dom';
import Copyright from "./Copyright";

import HeroAnimation from '../assets/llll.gif' 

const Home = () => {
const navigate = useNavigate();
// function goConnect() {
//   const navigate = useNavigate();
//   navigate('/contact')
// }
  const titleRef = useRef();
  const headingRef = useRef();
  const descRef = useRef();
  const desc2Ref = useRef();
  const heroImageRef = useRef();
  const navBtnRef = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      var tl = gsap.timeline();
      tl.from(titleRef.current, {
        x: -80,
        opacity: 0,
        duration: 0.5,
      });
      tl.from(headingRef.current, {
        y:130,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
      });

      tl.from(descRef.current, {
        x: -80,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
      },"-=0.3");
      tl.from(desc2Ref.current, {
        x: -80,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
      },"-=0.3");
      tl.from(heroImageRef.current, {
        x: 80,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
      },"-=1.6");
tl.from(navBtnRef.current, {
        y: 100,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
      },"-=1.3");

    });

    return () => ctx.revert();
  }, []);


  return (
    <>
    <div id="mainHeroContainer">


          <div id="mobileHeroCall">

          <MobileHero />
          </div>
         

      <div className="hero-left">
        <p id="hero-title" ref={titleRef}>Very Proud to introduce</p>
        <h2 id="hero-heading" ref={headingRef}>Aspiring <span> Full-Stack Developer </span> | Curious, Creative, and Committed.</h2>
        <p id="hero-desc" ref={descRef}>I'm currently building my skills in web development, learning technologies like HTML, CSS, JavaScript, and modern frameworks. This portfolio is a reflection of my journey, projects, and passion for creating clean, responsive, and functional websites. </p>
        <p id="hero-desc02" ref={desc2Ref}>I’m always exploring, always improving — and excited to bring ideas to life on the web.</p>

        <div className="hero-btn" ref={navBtnRef}>
          <button id="know-more" onClick={() => navigate('/about')}>Know More</button>
          <button id="contect" onClick={() => navigate('/contact')}>Contact</button>
        </div>
      </div>

      <div className="hero-right" ref={heroImageRef}>
        <img src={HeroAnimation} alt="HeroAnimation" />
      </div>

    </div>

    <Skill />
    <About />
    <Contact />
    <Footer />
    <Copyright />
   </>
  );
};

export default Home;