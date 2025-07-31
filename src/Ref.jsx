import React, { useState } from 'react'

const Ref = () => {
    const [position,setPosition] = useState(1)
  return (
    <header className="headers">
        <div className="inner" style={
            position === 1 ? {transform: "translateY(-22%)"} : 
            position === 2 ? {transform: "translateY(-56%)"} : 
            position === 3 ? {transform: "translateY(-92%)"} : {}
            }>
            <h1>A</h1>
            <h1>A</h1>

            <h1>B</h1>
            <h1>B</h1>

            <h1>C</h1>
            <h1>C</h1>
        </div>

        <div className='bt'>
            <button onClick={()=> setPosition(1)}>1</button>
            <button onClick={()=> setPosition(2)}>2</button>
            <button onClick={()=> setPosition(3)}>3</button>
        </div>


        <div className='sha'>
          HHHHH
        </div>
    </header>
  )
}

export default Ref
