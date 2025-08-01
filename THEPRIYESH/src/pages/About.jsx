import React from 'react'

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);



import '../cssContainer/about.css'




const About = () => {

  useGSAP(() => {
    gsap.from("#about-skill ul li", {
      y: 150,
      opacity: 0,
      duration: 1.2,
      stagger: 0.4,
    })

  })


  // useGSAP(() => {
  //   gsap.from("#about-heading h1", {
  //     x: -150,
  //     opacity: 0,
  //     duration: 1.3,
      
   
  //   })
  // })

  // useGSAP(() => {
  //   gsap.from("#about-heading p", {
  //     x: 400,
  //     opacity: 0,
  //     duration: 1.3,
   
  //   })
  // })

useGSAP(() => {
  gsap.from("#about-heading h1", {
    scrollTrigger: {
      trigger: "#about-heading h1",
      start: "top 80%", // start animation when h1 enters 80% from top
      toggleActions: "play none none reverse",
     
    },
    x: 150,
    opacity: 0,
    duration: 1.3
  });

  gsap.from("#about-heading p", {
    scrollTrigger: {
      trigger: "#about-heading p",
      start: "top 80%",
      toggleActions: "play none none reverse"
    },
    x: -100,
    opacity: 0,
    duration: 1.3
  });
});

useGSAP(() => {
    gsap.from("#about-intro p", { 
       scrollTrigger: {
      trigger: "#about-intro p",
      start: "top 78%",
      toggleActions: "play none none reverse"
    },
      y: 70,
      opacity: 0,
      duration: 1.3,
      stagger:0.4,
      

   
    })
  })
  return (
    <div className='parent'>
      <div className='about-flex'>

        <div id="about-heading">
          <h1>About Me </h1>
          <p>Passionate Web Developer & BCA Student from India 🚀</p>
        </div>

        <div id="about-intro">
          <p>
            Hey, I’m Priyesh — a self-taught web developer currently pursuing a BCA degree.
            I enjoy turning complex problems </p>
            <p> into clean and user-friendly websites.I’ve been building websites and web stories, exploring React, GSAP, and modern </p>
            <p> tools like Vite and Tailwind. </p>
        </div>

        <div id="about-skill">
          <ul>
            <li>💻 Frontend: HTML, CSS, JavaScript, React</li>
            <li>⚙️ Animation: GSAP, jQuery, Three.js</li>
            <li>📦 Tools: GitHub, VS Code, Figma</li>
            <li>📱 Responsive Design for all devices</li>
          </ul>

        </div>

        <div id="resume-download">
          <a href="/resume.pdf" className="resume-btn">Download Resume</a>

        </div>


      </div>

    </div>
  )
}

export default About
