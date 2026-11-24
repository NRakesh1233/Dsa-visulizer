

import "./footer.css"
import { Button } from "@mui/material"


export function Footer(){


    return(
    <div className="d-flex  align-items-center justify-content-around my-5 text-light footer1" style={{flexWrap:"wrap"}}>

<div className="fs-6 me-5">
© 2024 AlgoGlass. Built for the modern engineer.
</div>
<div className="ms-5">
<Button variant="text"  color="light"> Documentation</Button>
<Button variant="text" color="light"> Github</Button>
<Button variant="text" color="light">Privacy</Button>

</div>



    </div>)
}