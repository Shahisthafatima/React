import { Route, Routes } from 'react-router-dom'
import Internship from '../Pages/Internship'
import Home from '../Pages/Home'
import Courses from '../Pages/Courses'
import Placements from '../Pages/Placements'
import Review from '../Pages/Review'



function Routerapp() {
  return (
    <div>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/internship" element={<Internship/>}/>
            <Route path="/placements" element={<Placements/>}/>
            <Route path="/review" element={<Review/>}/>
            <Route path="/courses" element={<Courses/>}/>
        </Routes>
    </div>
  )
}


export default Routerapp