import React, { useState } from 'react'

function TemperatureConverter() {

    const [celsiusinput,setCelsiusInput] = useState("");
    const [farenheitresult,setFarenheitResult] = useState(null);

    const [error,setError] = useState("");

    const calculateFarenheit = () =>{
        if(celsiusinput !== ""){
            const farenheit = ( celsiusinput * 9 ) / 5 + 32;
            setFarenheitResult(farenheit);
            setError("");
        } else{
            setError("Enter a valid input");
            setFarenheitResult(null);
        }
    }

    const [farenheitinput,setFarenheitInput] = useState("");
    const [celciusresult,setCelsiusResult] = useState(null);

    const calculateCelsius = () =>{
        if (farenheitinput !== ""){
            const celsius = (( farenheitinput - 32 ) * 5) / 9;
            setCelsiusResult(celsius);
            setError("");
        } else{
            setError("Enter a valid input");
            setCelsiusResult(null);
        }
    }

  return (
    <div className='container w-75'>
    <div className="d-flex justify-content-center align-items-center vh-100 h-300">
        <div className="p-4 border border-2 bg-dark p-5 rounded">
            <h1 className='text-primary mb-4'>Temperature Converter</h1>
            <h3 className='text-center text-warning'>Celsius → Fahrenheit</h3>
            <input className="form-control w-100 mb-3 mt-4" type="number" value={celsiusinput} onChange={(e) => {setCelsiusInput(e.target.value);
                setFarenheitResult(null); setError("");
            }} placeholder="Enter temperature in °Celsius"/>
            <button className='btn btn-success w-100' onClick={calculateFarenheit}>Calculate</button>
            { error && <h4 className='text-center text-danger mt-3'>{error}</h4> }
            { farenheitresult !== null && (<h4 className='text-center text-info mt-3'>{farenheitresult}°F</h4>) }

            <hr />

            <h3 className='text-center text-warning'>Fahrenheit → Celsius</h3>
            <input className="form-control w-100 mb-3 mt-4" type="number" value={farenheitinput} onChange={(e) => {setFarenheitInput(e.target.value);
                setCelsiusResult(null); setError("");
            }} placeholder="Enter temperature in °Farenheit"/>
            <button className='btn btn-success w-100' onClick={calculateCelsius}>Calculate</button>
            { error && <h4 className='text-center text-danger mt-3'>{error}</h4> }
            { celciusresult !== null && (<h4 className='text-center text-info mt-3'>{celciusresult}°C</h4>) }
        </div>
    </div>
    </div>
  )
}

export default TemperatureConverter