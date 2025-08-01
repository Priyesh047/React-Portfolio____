import React, { useEffect, useRef, useState } from 'react'
import NavPic from '../assets/priyesh-image.jpeg'
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../cssContainer/navbar.css'
const Navbar = () => {

 
    const closeNavRef = useRef();
    const expandNavRef = useRef();
    const showNavRef = useRef();
     
    const {contextSafe} = useGSAP();


  const showMobileNav = contextSafe(() => {
    gsap.to(showNavRef.current, {
        x: 0,
        opacity: 1,
        duration: 1.9,
        ease: "power3.out"
    });
});

const hideMobileNav = contextSafe(() => {
    gsap.to(showNavRef.current, {
        x: 500,
        opacity: 1,
        duration: 2.5,
        ease: "power3.out"
    });
});



    let windowWidth = window.innerWidth < 620;

    var tl = gsap.timeline()
     

        useGSAP(() => {
            tl.from("#links", {
                x: windowWidth ? 40 : 0,
                y: windowWidth ? 0 : 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
            })
        })
     
    useGSAP(() => {
        tl.from("#nav-left-logo", {

            y: 20,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
        }, "-=1")
    })
 
 
    return (
        <nav>
            <div id="nav-container">

                <div id="nav-left-logo"><img src={NavPic} alt="Pic" /> <h2>ThePriyesh</h2></div>

                <div id="nav-right-links-section">
                    <div id="expand-navLinks" onClick={showMobileNav}><i ref={expandNavRef} className="ri-menu-3-line"></i> </div>
                    
                    <div className="nav-links" id='nav-links-id' ref={showNavRef}>
                        <i ref={closeNavRef} onClick={hideMobileNav} className="ri-close-fill"></i>
                        <NavLink id='links' to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>home </NavLink>
                        <NavLink id='links' to="/skill" className={({ isActive }) => (isActive ? 'active-link' : '')}>skill </NavLink> 
                        <NavLink id='links' to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')}>about </NavLink>
                        <NavLink id='links' to="/contact" className={({ isActive }) => (isActive ? 'active-link' : '')}>contact </NavLink> 
                        <NavLink id='links' to="/store" className={({ isActive }) => (isActive ? 'active-link' : '')}>store </NavLink>
                    </div>
                </div>


               
            </div>
        </nav>
    )
}

export default Navbar
