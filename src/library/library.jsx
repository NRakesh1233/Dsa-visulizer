

import "./library.css"

import { TextField } from "@mui/material"
import "../menu/menu.css"

export function Library(){

    return(
    <div className="p-5 ps-1 ">
    <div className="row text-light position-relative">
        <div className="col-2 side position-fixed  d-flex flex-column gap-5" style={{height:"100vh",padding:"none"}}>
       <div className="mt-5 ms-5">
         <div className="fs-2 fw-bold" style={{color:"skyblue"}}>Algorithm Library</div>
         <div className="fs-6 text-secondary">Structure Visualizer</div>
       </div>
       <div className="">         <ul className="lists" >
            <li  className="text-center"> <span className="bi bi-layout-three-columns fs-5"> <span className="ms-3">Arrays</span></span></li>
           <li className="text-center"> <span className="bi bi-link fs-5"> <span className="ms-3">Linked List</span></span></li>
      <li className="text-center"> <span className="bi bi-diagram-3 fs-5"> <span className="ms-3">Trees</span></span></li>

                      <li className="text-center"> <span className="bi bi-bounding-box fs-5"> <span className="ms-3">Graphs</span></span></li>

         </ul>
       </div>
       <hr />
       <div className="d-flex position-absolute justify-content-between gap-5"  style={{bottom:"80px"}}> 
         <div><span className="bi bi-gear fs-3 me-4 ms-2 " style={{cursor:"pointer"}}></span></div>
          <div><span className="bi bi-file-earmark-text fs-3 mx-5" style={{cursor:"pointer"}}></span></div>

       </div>

        </div>
        <div className="col-10" style={{marginLeft:"250px"}}>
            <div className="w-100 d-flex flex-column justify-content-center gap-3">
                <div className=" mx-5 fw-bold " style={{fontSize:"50px"}}>
                    
Master the logic behind <br /> <span className="" style={{color:"skyblue"}}> elegant code.</span>
                </div>

                <div className="fs-6  mx-5">
                    
Master the logic behind elegant code.
Browse our library of interactive algorithm visualizations. Deep dive into  <br />time complexity, memory allocation, and real-time execution flows.
                </div>

                <div className="position-relative mx-4">
                   <input type="text" placeholder="  Search Algorithms (e.g., QuickSort,Dijkstra,BFS).." className="mix_color search fs-5 text-light ms-5"></input>
                   <span className="bi bi-search position-absolute fs-3" style={{left:"51%",top:"10px",cursor:"pointer"}}></span>
                </div>

                <div className="card_container gap-4 mt-5"> 
                    <div className="card mix_color text-light">
                        <div className="card-header">
       <span className="bi bi-layout-three-columns btn btn-secondary icons mix_color"></span>
                        </div>
                        <div className="card-body">
   <div className="card-title text-light fs-2">
    Arrays
   </div>
   <div className="fs-6 text-secondary">
Explore linear data storage, sliding windows, and 2D matrix transformations.
   </div>
   <div className="d-flex gap-5 align-items-center justify-content-center mt-3">
    <div className="card_pills mix_color  ">O(1) Access</div>
    <div className="card_pills mix_color ">Contiguous</div>

   </div>
     <button className="btn view_btn mt-3 text-light">View Visualizer {">"}</button>

                        </div>
                    </div>
                       <div className="card mix_color text-light">
                        <div className="card-header">
       <span className="bi bi-layout-three-columns btn btn-secondary icons mix_color"></span>
                        </div>
                        <div className="card-body">
   <div className="card-title text-light fs-2">
  Sorting
   </div>
   <div className="fs-6 text-secondary">
Compare efficiency between MergeSort, QuickSort, and stability in BubbleSort.   </div>
   <div className="d-flex gap-5 align-items-center justify-content-center mt-3">
    <div className="card_pills mix_color  ">O(n log n)</div>
    <div className="card_pills mix_color ">In-place</div>

   </div>
     <button className="btn view_btn mt-3 text-light">View Visualizer {">"}</button>

                        </div>
                    </div>
                          <div className="card mix_color text-light">
                        <div className="card-header">
       <span className="bi bi-layout-three-columns btn btn-secondary icons mix_color"></span>
                        </div>
                        <div className="card-body">
   <div className="card-title text-light fs-2">
Linked Lists   </div>
   <div className="fs-6 text-secondary">
Understand pointer manipulation in Singly, Doubly, and Circular lists.   </div>
   <div className="d-flex gap-5 align-items-center justify-content-center mt-3">
    <div className="card_pills mix_color  ">Pointers</div>
    <div className="card_pills mix_color ">Dynamic</div>

   </div>
     <button className="btn view_btn mt-3 text-light">View Visualizer {">"}</button>

                        </div>
                    </div>
                          <div className="card mix_color text-light">
                        <div className="card-header">
       <span className="bi bi-layout-three-columns btn btn-secondary icons mix_color"></span>
                        </div>
                        <div className="card-body">
   <div className="card-title text-light fs-2">
  Searching
   </div>
   <div className="fs-6 text-secondary">
Master Binary Search, Exponential Search, and pattern matching logic.
   </div>
   <div className="d-flex gap-5 align-items-center justify-content-center mt-3">
    <div className="card_pills mix_color  ">O(log n)</div>
    <div className="card_pills mix_color ">Divided</div>

   </div>
     <button className="btn view_btn mt-3 text-light">View Visualizer {">"}</button>

                        </div>
                    </div>
                          <div className="card mix_color text-light">
                        <div className="card-header">
       <span className="bi bi-layout-three-columns btn btn-secondary icons mix_color"></span>
                        </div>
                        <div className="card-body">
   <div className="card-title text-light fs-2">
Trees
   </div>
   <div className="fs-6 text-secondary">
Visualize BST, AVL, and Red-Black tree rotations and traversals.   </div>
   <div className="d-flex gap-5 align-items-center justify-content-center mt-3">
    <div className="card_pills mix_color  ">Recursive</div>
    <div className="card_pills mix_color ">Hierarchical</div>

   </div>
     <button className="btn view_btn mt-3 text-light">View Visualizer {">"}</button>

                        </div>
                    </div>
                          <div className="card mix_color text-light">
                        <div className="card-header">
       <span className="bi bi-layout-three-columns btn btn-secondary icons mix_color"></span>
                        </div>
                        <div className="card-body">
   <div className="card-title text-light fs-2">
 Graphs
   </div>
   <div className="fs-6 text-secondary">
Navigate through pathfinding, spanning trees, and network flow problems.
   </div>
   <div className="d-flex gap-5 align-items-center justify-content-center mt-3">
    <div className="card_pills mix_color  ">Dijkstra</div>
    <div className="card_pills mix_color ">Topology</div>

   </div>
     <button className="btn view_btn mt-3 text-light">View Visualizer {">"}</button>

                        </div>
                    </div>
                </div>


<div className="mix_color ms-4 mt-5 d-flex justify-content-between align-items-center  ps-5" style={{height:"200px",width:"95%",flexWrap:"wrap"}}>
   <div className="w-75">
<h1>Learning Progress</h1>
<div className="progress" style={{width:"90%", height:"7px"}} > 
   <div className="progress-bar" style={{width:"20%"}}></div>
</div>
   </div>
   <div className="d-flex gap-4 position-relative">
      <div>
         <div className="fw-bold" style={{fontSize:"50px"}}>12h</div>
         <div className="fs-6" style={{color:"skyblue"}}>Focus Time</div>
      </div>
      
      <div className="mix_color position-absolute" style={{width:"1px" ,height:"60px", right:"100px", top:"20px"}}> </div>
      <div>
         <div className="fw-bold" style={{fontSize:"50px"}}>156</div>
         <div className="fs-6" style={{color:"skyblue"}}>
Executions</div>
      </div>
   </div>

  

</div>

            </div>
        </div>
    </div>

    </div>)
}