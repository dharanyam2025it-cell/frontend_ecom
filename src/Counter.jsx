import { useState } from "react";
function Counter(){
const [count , setCount]=useState(0);
    //fn increment count
    let handlecount=()=>{
        setCount(count+1)
    }
    return(
        <>
        <button onClick={handlecount}>count {count}</button>
        </>
    )
}

export default Counter