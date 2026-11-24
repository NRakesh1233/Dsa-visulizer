
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useDispatch, useSelector } from "react-redux";

import './arrays_interface_style.css'

import { useState,useEffect } from 'react';
export function Linear(){

    let values=[1,2,10,30,30,5]
    const[val,setval]=useState(values);
 const [current,setcurrent]=useState(-1);
  const [found,setfound]=useState(-1);
const[stlock,setst]=useState(false);
const [target,setTarget]=useState(30);
const [speed,setSpeed]=useState(500)
const stored=useSelector((state)=>(state.arrays))
const size=useSelector((state)=>(state.sizes))


useEffect(()=>{
    
   setval(stored[0])
    },[stored])
    


function LinearSearch() {
    let i = 0;
setst(true)
    let interval = setInterval(() => {


        if (i >= val.length) {
            clearInterval(interval);
            setcurrent(-1);
            alert("Not Found");
            setst(false)
            return;
        }

        setcurrent(i);

        if (val[i] == target) {
            setfound(i);
            clearInterval(interval);
              setst(false)
            return;
        }

        i++;

    }, speed);
}

    return(
<div className='mt-5 row'>

<div className="col-8 " style={{height:"100vh" ,width:"70%"}}>
    <div>
        <div className='fs-1 fw-bold' style={{color:"skyblue"}}>
 Linear Search
        </div>

        <div className='fs-5 text-light'>
     A searching algorithm that checks each element one by one from the beginning until the target element is found or the array ends.
        </div>
    </div>

<div className='mt-5 d-flex justify-content-around align-items-center'>
    <button className="btn mix_color text-light">Back</button>
    <div className="input-group w-25"><input type="text"  disabled={stlock} placeholder=" enter target value..."  className="form-control mix_color text-dark" onChange={(e)=>{
        setTarget(e.target.value)
    }} />
    <button className="btn  mix_color"><span className="bi bi-search text-light"></span></button></div>
    <button className='bt text-light btn btn-primary mix_color' onClick={LinearSearch} disabled={stlock}>start</button>
</div>
 <div className='array-container'>
         {
  val.map((value, i) => (
    <div
      key={i}
      className={
        i === found
          ? "box found"
          : i === current
          ? "box checking"
          : "box"
      }
    >      
      {value}
    </div>
  ))
}
        </div>

        <div className="d-flex justify-content-evenly align-items-center mt-5">
            <div className="text-light">
  Checking Index: {current}
</div>
<div className="text-light">
    element found at:{found}
</div>
<div className="text-light fs-2">
   
    Speed:<input type="range"  min={250}  step={250} max={1500}  disabled={stlock} onChange={(e)=>{
        setSpeed(e.target.value)
    }}></input>
     <div className="fs-5 ms-5 mt-2">{speed/1000}s</div>
</div>

        </div>
        </div>
        <div className="col-4"></div>
</div>

       
    )
}