import React,{useState} from "react";
export default function Counter() {
    const[count1,SetCount1] = useState(0);
    const[count2,SetCount2] = useState(0);
    return (
        <div >
            <h2>Count: {count1}</h2>
            <button onClick={() => SetCount2(count2+1)}>Button1</button>
             <h2>Count: {count2}</h2>
            <button onClick={() => SetCount1(count1+1)}>Button2</button>
            
        </div>
    )
}