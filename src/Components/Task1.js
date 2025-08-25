import React from "react";
import 'animate.css'
export default class Task1 extends React.Component{
    constructor(props)
    {
        super(props);
        this.state = {
            temp : "Thankyou for coming!"
        }
    }
render() {
    return (<div> <h2 className = "animate__animated animate__backInDown ">{this.state.temp} </h2></div>)
}
}