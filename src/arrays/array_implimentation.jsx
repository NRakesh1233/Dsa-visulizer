

import "./arrays_interface_style.css"
import "../menu/menu.css"
import "../library/library.css"
import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { save } from "../slicers/array_slicer";

export function Impliment(){


    const [lock,setlock]=useState(false);
    const [boxsize,setsize]=useState(5);
    const [values,setval]=useState([])

let dispatch=useDispatch();
const stored=useSelector((state)=>(state.arrays))

    
    useEffect(()=>{
     start()
    },[boxsize])

 useEffect(()=>{
    console.log(stored)
    },[stored])
    

function saving(){
setlock(true) 

dispatch(save(values))
}

     function start(){
       
  let boxes=[];
  let size=boxsize
  
  if(size>=5&&size<=15){
     setsize(size)
 setval(new Array(size).fill(0));
    }

    }
    return(<div className="row">
        <div className="col-9" style={{marginTop:"70px",height:"100vh"}}>
    <div>
  <div className="fs-1 fw-bold" style={{color:"skyblue"}}> Arrays</div>
    <div className="fs-6 text-success ">array implimentation</div>

    </div>
    <div className="m-5 d-flex  flex-column justify-content-center align-items-center gap-3 ">
<div className="text-light d-flex justify-content-between align-items-center w-100">
    <div className="d-flex flex-row  text-light gap-3">
         <div className="fs-5">size of Array:</div>
         <div><input type="number" className="mix_color text-light text-center" min={5}  max={15} style={{width:"70px"}}  onChange={(e)=>{
            setsize(  Number(e.target.value))
         }} /></div>
    </div>
    <div className="text-light">
       <Button type="submit"  variant="contained"  color="primary" onClick={saving} className="mx-5">Save</Button>
              <Button type="submit"  variant="contained"  color="primary" onClick={(e)=>{
                setlock(false)
              }}>edit</Button>

    </div>
   
</div>
<div className="d-flex justify-content-center  align-items-center arrays mt-5">
    {
     values.map((p,i)=>(

      <input type="number" key={i} className="box"  onChange={(e)=>{
        let temp=[...values]
        temp[i]=Number(e.target.value)
        setval(temp)
        
      }

      }   disabled={lock}   ></input>
     ))
    }
   
</div>

    </div>
  

</div>
<div className="col-3"></div>
    </div>)
}