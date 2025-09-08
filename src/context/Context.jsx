import { createContext } from "react"
import Child from "./child"
import Effect from "../Effect/useEffect"

export let store = createContext()

export default function Context(){
    let a = {
        name:"Rasika", class:"java"}



    return(
        <>
        <store.Provider value={a}>
            <Child/>
            {/* <Effect/> */}
        </store.Provider>
        </>
    )
}
