import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import TemperatureConverter from './components/TemperatureConverter'
import Counter from './components/Counter'
import Calculator from './components/Calculator'
import CalorieCalulator from './components/CalorieCalulator'

function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/calculator' element={<Calculator />}></Route>
      <Route path='/temperatureconverter' element={<TemperatureConverter />}></Route>
      <Route path='/counter' element={<Counter />}></Route>
      <Route path='/caloriecalculator' element={<CalorieCalulator />} ></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
