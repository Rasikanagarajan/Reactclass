import { useEffect, useState } from "react";

export default function Effect(props) {
  let [name, setName] = useState("");
  let [number, setNumber] = useState(0);
  let [age, setAge] = useState(0);
  
  // useEffect(() => {
  //   setName("Nagarajan");
  //   // setNumber(50)
  //   // setAge(50)
  // }, [name]);

  useEffect(()=>{
    setName(props.name)
    setNumber(props.initialNumber)
    setAge(props.initialAge)
  },[props.name, props.initialNumber, props.initialAge])
  console.log(props)

  return (
    <>
      <h1>{name}</h1>
      <h1>{age}</h1>
      <h1>{number}</h1>
      <button
        onClick={() => {
          setName("Rasika");
        }}   
      >
        click me
      </button>
      {console.log(name)}
      <button
        onClick={() => {
          setNumber(number + 1);
        }}
      >
        fav number
      </button>
      <button
        onClick={() => {
          setAge(age + 5);
        }}
      >
        Add Age
      </button>
      <button
        onClick={() => {
          setName("");
          setAge(0);
          setNumber(0)
        }}
      >
        Reset
      </button>
    </>
  );
}
