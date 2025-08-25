import React from "react";
import './Greeting.css';
import 'animate.css';
export default function Greeting(props) 
{
    return <><h1 className = "Greet animate__animated animate__bounce" >Welcome {props.name}</h1></>
}