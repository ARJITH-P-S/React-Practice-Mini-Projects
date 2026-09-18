import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div>

    <nav class="navbar navbar-expand-lg navbar-light bg-secondary">
    <div class="container-fluid">
    <a class="navbar-brand text-light" href="#">Operations</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav gap-3 ms-5">
        <li class="nav-item">
          <Link to="/" className='text-decoration-none text-light'>
          Home
          </Link>
        </li>
        
        <li class="nav-item">
            <Link to="/counter" className='text-decoration-none text-light'>
          Counter
          </Link>
        </li>
        
        <li class="nav-item">
          <Link to="/calculator" className='text-decoration-none text-light'>
          Simple Calculator
          </Link>
        </li>

        <li class="nav-item">
          <Link to="/temperatureconverter" className='text-decoration-none text-light'>
          Temperature Converter
          </Link>
        </li>

        <li class="nav-item">
          <Link to="/caloriecalculator" className='text-decoration-none text-light'>
          Calorie Calculator
          </Link>
        </li>

         <li class="nav-item">
          <Link to="/todo" className='text-decoration-none text-light'>
          Todo App
          </Link>
        </li>
       
      </ul>
    </div>
  </div>
</nav>

    </div>
  )
}

export default Navbar