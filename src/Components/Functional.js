import React from "react";
import 'animate.css';
import './Style.css';
const mystyle = {
    backgroundColor:"dodgerblue",
    borderRadius:"15px",
    padding:"5px"

}
export default function Functionalcomp({mylist}) {
    return (
        <div className = "animate__animated animate__bounce"style ={mystyle}>
        
           {
                mylist.map(item => 
                     (<div key = {item.name
                        
                     }>
                            <h3>Welcome {item.name} whose age is {item.age}</h3>
                    </div>
                    )
                )
           }
        </div>
    );
}

