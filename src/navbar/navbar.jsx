

import "./navbar.css"


import { Button } from "@mui/material";

 export function Navbar() {
  return (
   <div className="navbar navbar-expand-sm navbar-dark  navbar1" >
    <div className="container-fluid d-flex justify-content-between  shadow-lg ">
<button className="navbar-toggler  btn btn-whight"data-bs-toggle="collapse" data-bs-target="#col">
    <span className="navbar-toggler-icon"></span>
</button>
<div className="navbar-brand">
AlgoGlass
</div>
<div className=" navbar-nav navbar-collapse collapse text-light" id="col">
<Button variant="text" color="whight" href="#">Home</Button>
<Button variant="text" color="whight" href="#">Algorithms</Button>
<Button variant="text" color="whight" href="#">Visualizer</Button>
<Button variant="text" color="whight" href="#">Complexity</Button>
<Button variant="text" color="whight" href="#">About</Button>
</div>
<div>
    <button className="material-symbols-outlined bg-dark text-light" data-icon="dark_mode">dark_mode</button>

</div>
    </div>

   </div>
  );

}




