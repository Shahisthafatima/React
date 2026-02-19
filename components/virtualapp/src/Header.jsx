import React from "react";
import logo from "./assets/logo.jpg";
function Header(){
    return(
        <>
     <nav style={{display:"flex", alignItems :"center",gap:"10px", backgroundColor:"beige"}}>
        <img src={logo} alt='cat' height='80' width='80' />
        <ul style={{display:"flex", alignItems :"center",gap:"40px",listStyle :"none"}}>
        <li>Home</li>
        <li>placements</li>
        <li>services</li>
        <li>contact us</li>
        <li>courses</li>
        </ul>
     </nav>

</>
 )
 }

export default Header
