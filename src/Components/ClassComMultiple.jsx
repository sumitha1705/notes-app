import React ,{ useState}  from "react";
export  function Sample()
{
     
    
        const [sample,setSample] = useState(
            {
                Name: "Sumi",
                Age:"16"
            })
        return <>
                    <h1>Name = {sample.Name}</h1>
                    <h2>Age = {sample.Age}</h2>
                    <button onClick={() => {
                                            setSample(
                                                {Name:"Harish",Age:"23"}
                                            )
                                            }

                    }>NEXT</button>
                    
               </>
    
}
export  function ChangeButtonColor()
{
    const [col,setcol] = useState('white');
    return <>
                <button style = {{backgroundColor: col}}
                onClick={() => {setcol('dodgerblue')}}> Click..</button>

                
           </>
}
