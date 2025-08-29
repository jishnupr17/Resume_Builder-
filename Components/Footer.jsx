import React from 'react'
import { MdEmail } from "react-icons/md";
import { MdPhone } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";


const Footer = () => {
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',backgroundColor:'purple',color:'white',gap:'.1rem'}}>
       <h1>Contact us</h1>
       <p> <MdEmail /> jishnu@gmail.com</p>
       <p> <MdPhone /> 8129485299</p>

       <h4>Connect with us</h4>
       <div style={{display:'flex',flexDirection:'row',gap:'2rem',}}>
        <IoLogoWhatsapp  />
        <FaFacebook   />
        <AiFillInstagram />


       </div>
       <p style={{marginBottom:'1rem'}}>Designed & Built with ❤️ using React</p>

    </div>
  )
}

export default Footer
