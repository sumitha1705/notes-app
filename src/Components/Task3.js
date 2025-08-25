import React, { useState } from 'react';
export default function Task3(){
    const[name,setName] = useState('');
    const [num,setCount] = useState(0);
    const [result,setResult] = useState([]);
    const UpdateSate = () => {
        const no = parseInt(num);
        if(!isNaN(no) && name.trim() !== '')
        {
            const newar = Array(no).fill(name);
            setResult(newar); }
        else{
            setResult([]);
        } }
    return(
        <div>
            <input type='text' id = 'name' placeholder='Name' onChange={(e) => setName(e.target.value)}/>
            <br/>
            <input type = 'number' id = 'num' placeholder='Number' onChange={(e) => setCount(e.target.value)}/>
            <br/>
            <button id = "but" onClick={UpdateSate}>Submit</button>
            <div>
                {result.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
            </div>
        </div>
    )
}