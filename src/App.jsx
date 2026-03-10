import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ColorChange from './ColorChange'
function App() {
  const [color, setColor] = useState("white")

  const changeColor=(newColor)=>{
      setColor(newColor)
  }
    const randomColor=(newColor)=>{
      const colorArray=["green","red","purple","violet","black","orange","pink","gray"]
      let random=Math.floor(Math.random()*colorArray.length)
      setColor(colorArray[random])
  }


  return (
       <>
       <div className='d-flex flex-column align-items-center justify-content-center text-secondary' style={{height:'90vh', width:'100vw', backgroundColor:color}}>
        <h1>Background Changing App</h1>
        <h4>Color is <span className='fw-bolder text-light '>{color}</span></h4>
       </div>
       <ColorChange changeColor={changeColor} randomColor={randomColor}/>
       </>
      
    
  )
}

export default App
