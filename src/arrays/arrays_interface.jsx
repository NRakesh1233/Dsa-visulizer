



import "./arrays_interface_style.css"
import "../menu/menu.css"
import "../library/library.css"
import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { Link, Outlet } from "react-router-dom";
export function Aysiface(){

    const [lock,setlock]=useState(false);
    const [boxsize,setsize]=useState(5);
    const [values,setval]=useState([])




    useEffect(()=>{
    

    },[values])

function saving(){
setlock(true)
console.log(values)
   
}
    
  

    function start(e){
       
  let boxes=[];
  let size=parseInt(e.target.value)
  
  if(size>=5&&size<=15){
     setsize(size)
 setval(new Array(size).fill(0));
    }

    }

    return(
        <div>
            <div className="row">

 <div className="col-2 side d-flex flex-column gap-3 text-light" style={{height:"100vh",padding:"none"}}>
       <div className="mt-5 ms-5">
         <div className="fs-2 fw-bold" style={{color:"skyblue"}}>Algorithm Library</div>
         <div className="fs-6 text-secondary">Structure Visualizer</div>
       </div>
       <div className="">         <ul className="lists" style={{lineHeight:"40px"}} >
            <li  className="text-center"> <span className="bi bi-layout-three-columns fs-5"> <span className="ms-3">Arrays</span></span></li>
           <li className="text-center"> <span className="bi bi-search fs-5"> <span className="ms-3">  <Link to="linearsearch"> Linear Search </Link> </span></span></li>
      <li className="text-center"> <span className="bi bi-diagram-3 fs-5"> <span className="ms-3">Binary Search</span></span></li>

              <li className="text-center"> <span className="bi bi-filter fs-5"><span className="ms-3"> Bubble Sort</span></span></li>
              <li className="text-center"> <span className="bi bi-bounding-box fs-5"><span className="ms-3"> Quick Sort</span></span></li>
                      <li className="text-center"> <span className="bi bi-merge fs-5"><span className="ms-3">Merge Sort</span></span></li>

         </ul>
       </div>
       <hr />

       <div className="d-flex flex-column justify-content-center align-items-center gap-4">
        <div>
            <button className="btn account_btn">new simulation </button>
        </div>
         <div className="d-flex  justify-content-between gap-5 ms-5"> 
         <div><span className="bi bi-gear fs-3 " style={{cursor:"pointer"}}></span></div>
          <div><span className="bi bi-file-earmark-text fs-3 mx-5" style={{cursor:"pointer"}}></span></div>

       </div>
       </div>
      

        </div>
<div className="col-10">

    <Outlet/>

</div>

            </div>
        </div>
    )
}