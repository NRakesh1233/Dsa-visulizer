
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "bootstrap-icons/font/bootstrap-icons.css";
const particles=document.getElementById("particles-js");
const particleCount=100;

for(let i=0;i<particleCount;i++){

    let particle=document.createElement("div");
    particle.className="position-absolute rounded-circle bg-primary"
    let size=Math.random()*4+2;
    particle.style.height=`${size}px`
    particle.style.width=`${size}px`
    let x= Math.random()*100
    let y=Math.random()*100
    particle.style.left=`${x}%`
    particle.style.top=`${y}%`
    let duration=Math.random()*10+10;
    let delay=Math.random()*5;
    particle.style.animation=`partcle ${duration}s ${delay}s infinite ease-in-out`
    particle.style.pointerEvents="none"
    particles.appendChild(particle)
    
}

