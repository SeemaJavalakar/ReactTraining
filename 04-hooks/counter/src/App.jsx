import { useState } from "react";

function App() {

  const [counter,setcount] = useState(5);
  
  const addValue = () => {
    console.log(`value added`,Date.now());
    counter<20 ?  setcount(counter+1) : document.querySelector('#message').innerHTML = "The value cannot be greater than 20";

    //setter method also accept a callback function where we can refer prevoius values.

    setcount((prevcount)=>prevcount+1);
  }

  function subtractCounter(){
  counter>=1 ?  setcount(counter-1) : document.querySelector('#message').innerHTML = "The value cannot be less than 0"
  }

  return (
    <>
      <h1>Counter Project</h1>
      <br/>
      <h2>Counter Value : {counter}</h2>
      <button onClick={addValue}>Add Value</button>
      <br/>
      <button onClick={subtractCounter}>Subtract Value</button>
      <p id="message"></p>
    </>
  )
}

export default App
