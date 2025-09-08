import { useCallback, useMemo, useState } from "react"

export default function Memo(){

    let [count,setCount]=useState(0)
    let [dark,setDark]=useState(false)

    let theme={
        backgroundColor:dark ? "black" : "white",
        color:dark ? "white" : "black"
    }

    let doublenumber = useMemo(()=>{
       return  slowfun(count)
    },[count])
 
    return(
        <>
        <input type="number" value={count} onChange={(e)=>{
            setCount(e.target.value)
        }} />
        <button onClick={()=> setDark(perv => ! perv)}>Toggle</button>
        <h1 style={theme}>{doublenumber}</h1>
        </>
    )
}
export function slowfun(num){
    console.log("running slow")
    for(let i=0; i<1000000000; i++){}
    return num*2
}