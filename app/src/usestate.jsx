import React, { useState } from 'react'

function Usestate() {
    const [count,setcount]=useState(0);
    function handle(){
        setcount(count+1)
    }
    function handlee(){
        setcount(count-1)
    }
  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick={handle}>increment</button><button onClick={handlee}>decrement</button>
    </div>
  )
}

export default Usestate
