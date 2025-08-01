import React from 'react'
import '../cssContainer/footer.css'
import Social from './Social';
import priyeshPic from '../assets/priyesh-image.jpeg'
import emailPic from '../assets/email.png'
import phonePic from '../assets/phone.png'

const Footer = () => {


    return (
        <div>
            <footer>
                <div className="footer-content">
                    <div className="footer-left">
                        <div className="logo-name">
                            <a href="#" className="logo-link"><img src={priyeshPic} alt="logo" className="logo" /></a>
                            <div className="logo-footer-name">ThePriyesh</div>

                        </div>
                        <p className="footer-desc">A Gerat hardworking Boy</p>
                        <div id='importedSocial'><Social/></div>

                    </div>


                    <div className="footer-right">
                        <div className="social-links">
                            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=ruke9998@gmail.com" target="_blank">
                               <img style={{marginTop:"5px"}} src={emailPic} alt="phonelogo" />Ruke9998@gmail.com</a>
                            
                            <a href="tel:+9162XXXX21" target="_blank" rel='noopener noreferrer'>
                                <img src={phonePic} alt="phonelogo" />92XXXX6260</a>
                           
                            <a href="https://www.google.com/maps?q=Phase+2,+Saket" target="_blank" rel='noopener noreferrer'>
                               <i id='locationPic' className="ri-map-2-fill"></i><p>Phase 2, Saket</p></a>
                             
                        </div>
                    </div>
                </div>

            </footer >

        </div >
    )
}

export default Footer;
