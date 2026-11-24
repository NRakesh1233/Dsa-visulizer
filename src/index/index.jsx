import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "bootstrap-icons/font/bootstrap-icons.css";




import { Navbar } from "../navbar/navbar";
import { Menu } from "../menu/menu";
import { Library } from "../library/library";


import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Aysiface } from "../arrays/arrays_interface";
import { Linear } from "../arrays/linear_search";
import { Impliment } from "../arrays/array_implimentation";


export function Index(){

    return(<div>

<Navbar/>
<div>
  <BrowserRouter>
  <Routes>
    <Route  path='/' element={<Menu/>}></Route>
    <Route path='library' element={<Library/>}></Route>
    <Route  path="library/arrays" element={<Aysiface/>}>
    <Route  index element={<Impliment/>}>
    </Route>
    <Route path="linearsearch"  element={<Linear/>}>

    </Route>
    </Route>
       


  </Routes>
  </BrowserRouter>
</div>


    </div>)
}