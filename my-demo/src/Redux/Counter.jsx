import React, { useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import {increment,decrement,incrementByAmount,reset} from './counterSlice'
function Counter() {
    const count = useSelector((state)=>state.counter.value);
    const dispatch= useDispatch();
    let [amount,setAmount] = useState(5);
  return (
    <div>
      <h1>{count}</h1>
      <div>
        <button onClick={()=>dispatch(increment())}>+</button><br/>
        <button onClick={()=>dispatch(decrement())}>-</button>
      </div>

       <div>
            <input type='number' value={amount} onChange={(e)=>setAmount(Number(e.target.value))} /><br/>
            <button onClick={()=>dispatch(incrementByAmount(amount))}>Add amount</button>{" "}
            <button onClick={()=>dispatch(reset())}>Reset</button>
       </div>
      
    </div>
  )
}

export default Counter
