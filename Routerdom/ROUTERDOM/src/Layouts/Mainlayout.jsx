import React from 'react'
import Header from '../Components/Header'
import Cards from '../Components/Card'
import Footer from '../Components/Footer'
import Routerapp from '../Routerdom/Routerapp'


function Mainlayout() {
  return (
    <div>
        <Header/>
        <br/>
        <Routerapp/>
        <Cards/>
        <br/>
        <Footer/>
    </div>
  )
}

export default Mainlayout