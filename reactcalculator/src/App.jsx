import { useState } from 'react'
import './App.css';
import Display from './components/Display';
import Result from './components/Result';

function App() {

  let [value, setValue] = useState(0);
   


  return (
    <>
    <Display setValue={setValue}></Display>
    {value? <Result value={value}></Result>:''}
    </>
  )
}

export default App
