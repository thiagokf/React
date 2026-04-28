import { useState } from 'react';
import JsxExample from './components/JsxExample';
import './App.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>JSX</h1>
      <JsxExample />
    </>
  )
}

export default App
