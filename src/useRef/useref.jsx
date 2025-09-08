import { useRef, useState } from "react"

export default function Useref(){

    let [name,setName] = useState("")

    let inputref = useRef()

    function display(){
        setName("Nagarajan")
    }

    return(
        <>
        <input type="text" ref={inputref}/>
        <h1>My name is {name}</h1>
        <button onClick={display}>click me</button>
        </>
    )
}