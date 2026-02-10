import React, { useState } from 'react'

function CalorieCalulator() {
    const [data,setData] = useState({'weight':'','height':'','age':'','activityLevel':'','gender':''});
    const [result,setResult] = useState('');

    const calculateCalorie = () =>{
        const { weight,height,age,activityLevel,gender } = data;

        if (!weight || !height || !age || !activityLevel || !gender){
            alert("Please fill all the fields");
            return;
        }

        const w = Number(weight);
        const h = Number(height);
        const a = Number(age);
        const activity = Number(activityLevel);

        let BMR;

        if(gender === "male"){
            BMR = 10 * w + 6.25 * h - 5 * a + 5;
        } else{
            BMR = 10 * w + 6.25 * h - 5 * a - 161;
        }

        const calories = BMR * activity;
        setResult(Math.round(calories));
    }

    return(
        <div className='container w-75'>
            <div class="d-flex justify-content-center align-items-center vh-100 h-300">
                <div class="p-4 border bg-dark p-5 rounded">
                    <h1 className='text-light'>BMI Calculator</h1>
                    <div class="mb-3">
                        <label for="exampleFormControlInput1" class="form-label text-light">Gender</label>
                        <select class="form-select mb-3" value={data.gender} onChange={(e) => {setData({...data,'gender':e.target.value})}} aria-label="Default select example">
                            <option value="" disabled>Choose Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>

                        <div class="mb-3">
                            <label for="exampleFormControlInput1" class="form-label text-light">Weight</label>
                            <input type="number" class="form-control mb-3" onChange={(e) => {setData({...data,'weight': e.target.value})}} id="exampleFormControlInput1" placeholder="Enter your weight(kg)"></input>

                            <label for="exampleFormControlInput1" class="form-label text-light">Height</label>
                            <input type="number" class="form-control mb-3" onChange={(e) => {setData({...data,'height':e.target.value})}} id="exampleFormControlInput1" placeholder="Enter your height(cm)"></input>

                            <label for="exampleFormControlInput1" class="form-label text-light">Age</label>
                            <input type="number" class="form-control mb-3" onChange={(e) => {setData({...data,'age':e.target.value})}} id="exampleFormControlInput1" placeholder="Enter your age(years)"></input>

                            <label for="exampleFormControlInput1" class="form-label text-light">Activity Level</label>
                            <select class="form-select" value={data.activityLevel} onChange={(e) => {setData({...data,'activityLevel':e.target.value})}} aria-label="Default select example">
                                <option value="" disabled>Activity Level</option>
                                <option value="1.2">Sedantary (little/ no excercise)</option>
                                <option value="1.375">Lightly Active (excercise 1-3 days/week)</option>
                                <option value="1.55">Moderately Active (excercise 3-5 days/week)</option>
                                <option value="1.725">Very Active (excercise 6-7 days/week)</option>
                                <option value="1.9">Extra Active (very intense activity)</option>
                            </select>
                        </div>
                            <button type="button" class="btn btn-outline-success w-100 mt-3" onClick={calculateCalorie}>Calculate</button>

                            <h2 className='text-light text-center mt-3'>{result && <p>You need {result } calories per day</p>}</h2>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default CalorieCalulator