import React from "react";
export default function MyButton() {
    function handleClick() {
        alert("Button clicked");
    }
    return<>
    <button onClick={handleClick}>I am a Button </button>
    </> 
}