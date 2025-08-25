import React, { useState } from 'react'



export default function ButtonClick() {

    const[count,setCount ]= useState(0);

    const Increment = () => {
        setCount(count + 1)
    };


    return(
       
        <div style={{display:'flex',alignItems:'center',gap:'20px',justifyContent:'center'}}>
            <h3>{count}</h3>
            <button onClick={Increment}>Clickme </button>
            </div>
       
    )
}


