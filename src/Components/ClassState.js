import React from "react";
import { Component } from "react";
export default class ClassState extends Component {
    constructor()
    {
        super();
        this.state = {
            color:"blue"
        };
    
    }

    render () {
            return <>
                    <h2> My favirote color is {this.state.color}</h2>
                    <button onClick={() => {this.setState({color:"Black"})} }>Click</button>
                    </>
          
        }
    }