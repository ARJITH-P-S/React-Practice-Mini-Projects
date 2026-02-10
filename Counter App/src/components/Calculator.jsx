import React, { useState } from 'react'

function Calculator() {
    const [num1,setNum1] = useState('');
    const [num2,setNum2] = useState('');
    const [result,setResult] = useState(null);

    const addNum = () =>{
        const result = Number(num1) + Number(num2); 
        setResult(result);
    }

    const subNum = () =>{
        const result = Number(num1) - Number(num2);
        setResult(result);
    }

    const byNum = () =>{
        const result = Number(num1) / Number(num2);
        setResult(result);
    }

    const multiNum = () =>{
        const result = Number(num1) * Number(num2);
        setResult(result);
    }

    const allClear = () =>{
        setNum1('');
        setNum2('');
        setResult(null);
    } 

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center">
      
      <div className="d-flex flex-column align-items-center bg-dark border border-2 pt-5 pb-5 px-5 rounded">
      <h2 className="mb-4 text-center text-light">Calculator</h2>

      <input className="form-control w-100 mb-3" type="number" value={num1} onChange={(e) => {setNum1(e.target.value)}} placeholder="1st Number"/>

      <input className="form-control w-100 mb-4" type="number" value={num2} onChange={(e) => {setNum2(e.target.value)}} placeholder="2nd Number"/>

      {/* Buttons */}
      <div className="row w-100 g-2">
        <div className="col-6">
          <button className="btn btn-secondary w-100" onClick={addNum}>+</button>
        </div>
        <div className="col-6">
          <button className="btn btn-secondary w-100" onClick={subNum}>-</button>
        </div>

        <div className="col-6">
          <button className="btn btn-secondary w-100" onClick={byNum}>/</button>
        </div>
        <div className="col-6">
          <button className="btn btn-secondary w-100" onClick={multiNum}>×</button>
        </div>

        <div className="col-6 btn btn-success text-center">
            {result !== null ? `Result : ${result}` : 'Result Loading'}
          </div>

        <div className="col-6">
          <button className="btn btn-danger w-100" onClick={allClear}>AC</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Calculator
