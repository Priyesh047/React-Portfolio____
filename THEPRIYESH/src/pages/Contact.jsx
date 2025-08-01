import React, { useRef } from 'react'

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";

import '../cssContainer/contact.css'
import Social from '../pages/Social'
import Forms from '../pages/Forms'


const Contact = () => {
gsap.registerPlugin(ScrollTrigger);

  const h1Ref = useRef();
const pRef = useRef();


useGSAP(() => {
  gsap.from(h1Ref.current, {
    scrollTrigger: {
      trigger: "#contact-container h1",
      start: "top 80%", // start animation when h1 enters 80% from top
      toggleActions: "play none none reverse",
     
    },
    x: -250,
    opacity: 0,
    duration: 1.3
  });
});

useGSAP(() => {
  gsap.from( pRef.current, {
    scrollTrigger: {
      trigger: "#contact-container h1",
      start: "top 80%", // start animation when h1 enters 80% from top
      toggleActions: "play none none reverse",
     
    },
    x: 250,
    opacity: 0,
    duration: 1.3
  });
});

  return (
    <div id='parent'>
      <div id='contact-container'>
        <h1 ref={h1Ref}> Get in Touch</h1>
        <p ref={pRef}>I’d love to hear from you — whether
          it's a project, job opportunity,
          or just a chat. Drop a message below,
          and I’ll get back to you as soon as possible.
        </p>  
 
        <Social /> 
      
        <Forms />
      
      </div>
      
    </div>
  )
}

export default Contact
