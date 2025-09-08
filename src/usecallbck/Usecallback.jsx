import { useState , useCallback } from "react"

export default function Usecallback(){

    let [count,setCount]=useState(0)

    let call = useCallback((a,b)=>{
        return count+a+b
    },[count])
    function add(){
        setCount(count+1)
    }
    function sub(){
        setCount(count-1)
    }
    return(
        <>
        <h1>{call(2,5)}</h1>
        <button onClick={add}>+</button>
        <button onClick={sub}>-</button>
        </>
    )
}