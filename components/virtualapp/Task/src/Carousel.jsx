import React from "react";
import logo from "./assets/logo.jpg";
import logo2 from "./assets/logo2.jpg";
import logo3 from "./assets/logo3.jpg";

function CarouselComponent(){
    return (
        <>
         <div>
        <div id="carouselExample" className="carousel slide">
  <div className="carousel-inner">  
 


    <div className="carousel-item active">
     <img src={logo} className="d-block w-100 "
    style={{ height: "700px", objectFit: "cover" }} alt=""/>

    </div>
         <div className="carousel-item">
     <img src={logo2} className="d-block w-100"
     style={{ height: "700px", objectFit: "cover" }} alt=""/>

    </div>
    <div className="carousel-item ">
     <img src={logo3} className="d-block w-100" 
     style={{ height: "700px", objectFit: "cover" }} alt=""/>

    </div> 

  </div> 
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
        </div>
        </>
    )
}
export default CarouselComponent;