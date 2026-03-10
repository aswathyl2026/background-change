import React from 'react'

function ColorChange({changeColor,randomColor}) {
  //console.log(colorFromParent);
  
  return (
   
       <div className="container d-flex flex-row justify-content-center align-items-center gap-5 text-light p-3">
        <button className="btn btn-danger w-25" onClick={()=>changeColor("red")}>RED</button>
        <button className="btn btn-primary w-25" onClick={()=>changeColor("blue")}>BLUE</button>
        <button className="btn btn-success w-25" onClick={()=>changeColor("green")}>GREEN</button>
        <button className="btn btn-warning w-25" onClick={()=>changeColor("yellow")}>YELLOW</button>
        <button className="btn btn-secondary w-25" onClick={randomColor}>RANDOM COLOR</button>
        
      
    </div>
  )
}

export default ColorChange
