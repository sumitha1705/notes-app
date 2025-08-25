import React,{useState} from "react";
export default function Nameform() 
{
    const[name ,setName] = useState('');
    function handlesubmit(event){
        alert('submited name '+name);
        event.preventDefault();
    }
    function handlechange() {
        setName(event.target.value);
    }

    return (
        <form onSubmit={handlesubmit}>
            <input type="text" value={name} onChange={handlechange}/>
            <button type="submit">Submit</button>
        </form>
    )
}