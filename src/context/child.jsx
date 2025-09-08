import { useContext } from "react"
import { store } from "./Context"

export default function Child(props){
    let d = useContext(store)
    // console.log(d.name,d.class)


    return(
        <>
        <h1>child components</h1>
        <div>
      <h2>Name: {props.name}</h2>
      <p>class: {props.class}</p>
    </div>
        </>
    )
}
