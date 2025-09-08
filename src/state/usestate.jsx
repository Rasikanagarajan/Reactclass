import { useState } from "react";

export default function State() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState(0)

  return (
    <>
      <h1>My name is {name} and my fav {number}</h1>
      <button
        onClick={() => {
          setName("Rasikanagarajan");
        }}
      >
        Click me
      </button>
      <button onClick={() =>{
        setNumber(number+5)
      }}>Fav num</button>
      <button onClick={()=>{
        setName("")
        setNumber(0)
      }}>Reset</button>
    </>
  );
}
