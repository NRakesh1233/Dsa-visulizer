
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Button } from "@mui/material";
import "./menu.css"
import { Footer } from "../footer/footer";


export function Menu(){

    return(
     
        <div className="d-flex flex-column align-items-center justify-content-center menu mt-5 "> 
<div className="border border-success border-1 rounded-pill p-1 ">
        <span class="material-symbols-outlined text-[18px]" data-icon="auto_awesome">auto_awesome</span>

  <span className="mx-2 ">

    Next-Gen  Visual  Learning
</span>

</div>

<div className="my-2">
    <div className="fw-bold text-whight my-2" style={{fontSize:"70px"}}>DSA Visualizer</div>
    <div className="my-2 fw-bold">
       <p className="text-center d-inline ms-4">Learn Data Structures and Algorithms</p>   <br></br>  Through Interactive Visualizations. Master <br></br><p className="mx-4">complexity with clarity.</p>
    </div>


</div>
<div className="d-flex flex-row align-items-center justify-content-center gap-4 mb-5" style={{flexWrap:"wrap"}}>
<Button type="submit" variant="contained"   style={{backgroundColor:"skyBlue",width:"250px",height:"60px"}}>Start Visualizing</Button>
<Button type="submit" variant="contained"  color="secondary" className="shadow-sm"   style={{width:"250px",height:"60px"}}>Explore Algorithms</Button>


</div>


<div className="cz mt-5 p-4 position-relative  d-flex justify-content-center">

<div className="cz_in position-absolute">
    <div className="d-flex gap-5">
        <div className="d-flex gap-1 me-4">
<div className="ball bg-primary rounded-circle"></div>
  <div className="ball bg-danger rounded-circle"></div>
 <div className="ball bg-warning rounded-circle"></div>
        </div>
  <div className="text-success ms-4 fs-6">
    binary_tree.java
  </div>

    </div>
    <div className="fs-6 p-4">
        <div className="text-primary">void  inorder  <span>(Node* root){"{"}</span>
</div>
<div className="text-success ms-4">if (root == NULL) return;</div>
<div  className="text-success me-4">inorder(root-{">"}left);</div>
<div className="text-primary ms-4">cout {'<< root->data << " "' };</div>
<div  className="text-success">{"inorder(root->right);"}</div>
<div  className="text-primary">{"}"}</div>
    </div>
</div>

<div className="position-relative bsearch shadow-lg">

    <div className="d-flex justify-content-between fs-5 position-absolute w-100 p-4" style={{bottom:"30px"}}>
   <div className="w-50">
        
        <div className="text-primary ">
Breadth First Search</div>
<div className="text-secondary">Traversing Layer: 4</div>
    </div>
     <div className="d-flex gap-2  btn-group">

<button className="bi bi-play-fill btn btn-group-item mix_color text-light"></button>

<button className="bi bi-skip-end-fill mix_color text-light btn-group-item" ></button>
  </div>
    </div>
 
 
</div>
</div>

<div className="mt-5">
    <h1>How  it Works</h1>
</div>
<div className="bg-primary rounded-pill" style={{height:"7px",width:"100px"}}></div>
<div className="d-flex gap-5 mt-5 align-items-center justify-content-center w-100" style={{flexWrap:"wrap"}}>
    <div className="card cards mix_color">
        <div className="card-header">
            <span className="bi bi-basket2-fill btn mix_color text-light"></span>
        </div>
        <div className="card-body text-light">
  <div className="card-title ">
    Select Structure
  </div>
  <div className="fs-6">
    Choose from a vast library of arrays, trees, <br /> graphs, and linked lists to visualize.
  </div>

        </div>
    </div>
    <div className="card cards mix_color">
     
         <div className="card-header">
            <span className="   bi bi-gear-wide-connected btn mix_color text-light"></span>
        </div>
        <div className="card-body text-light">
            <div className="card-title ">
             Control Flow

            </div>
            <div className="fs-6">
                Step through code execution line-by-line or watch at your own speed with granular controls.
            </div>
        </div>
        
    </div>
    <div className="card cards mix_color" >
         <div className="card-header">
            <span className="bi bi-graph-up-arrow btn mix_color text-light"></span>
        </div>
        <div className="card-body text-light">
            <div className="card-title">
                Analyze Complexity
            </div>
            <div className="fs-6">
                Real-time Big-O analysis and space complexity metrics as you simulate algorithms.
            </div>
        </div>
    </div>
</div>

<div className="m-5"  style={{width:"80%"}}>
    <div className=" w-100 d-flex justify-content-between align-items-center mt-5">
        <div className="w-50">
           <h1>Popular Algorithms</h1>
            <div className="fs-6">Jump into our most explored visualization modules.</div>
        </div>
        <div className="text-primary">
            <span className="fs-5 view">View All Library  </span>
            <span className="bi bi-arrow-right text-primary "> </span>
        </div>
    </div>

    <div className="d-flex  justify-content-center align-items-center  gap-1 mt-5" style={{flexWrap:"wrap"}}>
        <div className=" keyboard mix_color" style={{padding:"0px", width:"49%"}}>
  <img src="public/keyboard.png" alt=""  className="w-100 h-100 keyboard_img" />
        </div>
        <div className=" position-relative" style={{width:"50%"}}> 
<div className="mix_color w-100  p-4 card1" style={{height:"280px"}}>
    <h3>Binary Search Trees</h3>
    <div className="fs-6">Visulize AVL,Red-Black, And Segment Trees In Real-Time </div>
    
    <span className="bi bi-diagram-3 fs-1 position-absolute " style={{right:"35px",top:"120px"}}></span>
</div>
  <div className="d-flex mt-3 justify-content-center align-items-center  gap-3" style={{flexWrap:"wrap"}}>
            <div className="mix_color p-4  position-relative" style={{height:"285px",width:"280px",cursor:"pointer"}}>
                <div className=""> <span className="bi bi-sign-turn-right fs-2" style={{color:"skyblue"}}></span></div>

    <div className=" position-absolute" style={{bottom:"20px"}}>
         <div className="fs-4">Dijkstra's</div>
         <div className="fs-6 text-success">Shortest path logic.</div>
    </div>
       
     
  
            </div>
            <div className=" mix_color position-relative p-4" style={{height:"285px",width:"280px",cursor:"pointer"}}>
                <div className=""> <span className="bi bi-link fs-2" style={{color:"skyblue"}}></span></div>

    <div className=" position-absolute" style={{bottom:"20px"}}>
         <div className="fs-4">Linked Lists</div>
         <div className="fs-6 text-success">Pointer manipulation.</div>
    </div>

            </div>
        </div>
        

        </div>

      
    </div>
</div>


<div className="mix_color my-5 d-flex flex-column justify-content-center align-items-center" style={{width:"75%",height:"40vh"}}>
    <h1>Ready to master logic?</h1>
    <div className="text-center w-75 my-3 fs-5">
        Join thousands of developers using AlgoGlass to crack  <br></br> the coding interview and build technical intuition.
    </div>
    <div mt-3>
        <button className="btn account_btn"> Create Free Account</button>
    </div>

</div>

<div className="w-100">
    <Footer/>
</div>
        </div>
        
       
      
    )

}