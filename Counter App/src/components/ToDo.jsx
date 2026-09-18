import { useState } from "react";

function ToDo() {
    const [task,setTask] = useState('');
    const [tasks,setTasks] = useState([]);

    const addTask = () =>{
        if (task === "") return;
        setTasks([...tasks,task]);
        setTask("");
    }

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center">
      <div className="bg-dark border border-2 p-5 rounded" style={{ width: "400px" }}>
        
        <h2 className="mb-4 text-center text-light">Todo App</h2>

        <div className="mb-3">
          <label className="form-label text-light">Enter a Task :</label>
          <input type="text" className="form-control" placeholder="Enter task" value={task} onChange={(e) => {setTask(e.target.value)}} />
        </div>

        <div className="text-center">
          <button className="btn btn-success w-100" onClick={addTask}>
            Submit Task
          </button>
        </div>

        {/* <ul className="text-light mt-3">
            {tasks.map((t,i) => (
                <li key={i}> Task : {i + 1} <br />{t}</li>
            ))}
        </ul> */}


        {tasks.map((t,i) => (
            <div class="card" style="width: 18rem;" key={i}>
                <div class="card-body">
                    <h5 class="card-title">Card title</h5>
                    <h6 class="card-subtitle mb-2 text-muted">Task {i + 1}</h6>
                    <p class="card-text text-light">{t}</p>
                </div>
            </div>
        ))}


      </div>
    </div>
  );
}

export default ToDo;
