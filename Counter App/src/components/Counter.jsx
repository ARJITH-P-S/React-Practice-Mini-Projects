import React, { useState } from 'react'

function Counter() {
    const [count,setCount] = useState(0);
    const [resetValue,setResetValue] = useState("");
    
    const increase = () =>{
        setCount(count + 1);
    }

    const decrease = () =>{
        setCount(count - 1);
    }

    const reset = () =>{
        setCount(0);
    }

  return (
    <div>
        <div className='container w-75'>
    <div class="d-flex justify-content-center align-items-center vh-100 h-300">
        <div class="p-4 border bg-dark p-5 rounded text-center">
            <h1 className='text-light'>Simple Counter</h1>
            <h2 className='text-warning mt-2'>Count : {count}</h2>

            <button className='mt-2 btn btn-success me-3 w-25' onClick={increase}>+</button>
            <button className='mt-2 btn btn-secondary w-25' onClick={decrease}>-</button>
            <button className='mt-2 btn btn-danger ms-3 w-25' onClick={reset}>AC</button>
        </div>
    </div>
    </div>
    </div>
  )
}

export default Counter