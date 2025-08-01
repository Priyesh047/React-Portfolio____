 

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
 import '../cssContainer/store.css';  

const Store = ({ text }) => {
  const h1Ref = useRef();

  useEffect(() => {
    if (h1Ref.current) {
      const h1Element = h1Ref.current;
      const h1Text = text || h1Element.textContent;  
      const splittedText = h1Text.split("");
      const halfValue = Math.ceil(splittedText.length / 2);  

      let clutter = "";

      splittedText.forEach((elem, idx) => {
        if (idx < halfValue) {
          clutter += `<span class="a">${elem}</span>`;
        } else {
          clutter += `<span class="b">${elem}</span>`;
        }
      });

      h1Element.innerHTML = clutter;

      gsap.from(".a", {
        y: 70,
        duration: 1.3,
        delay: 0.2,
        opacity:0,
        stagger: 0.19,
        ease:'power2.out'
      });

      gsap.from(".b", {
        y:70,
        duration: 1.3,
        delay: 0.2,
        opacity: 0,
        stagger: -0.19,
         ease:'power2.out'
      });
    }
  }, [text]);  

  return (
    <div id="store-main-div">
      <h1 ref={h1Ref}> 
     { text}
    </h1>
    <h2>our team is working hard to complete LUKASHA</h2>
    </div>
    
  );
};

export default Store;
