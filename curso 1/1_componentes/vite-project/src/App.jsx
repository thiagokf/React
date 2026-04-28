import { useState } from 'react'
import './App.css'

//importar componente filho

import FunctionalComponent from './components/FunctionalComponent'
import ClassComponent from './components/ClassComponent'
import PropsExample from './components/PropsExample'

function App() {
  return (
    <>
      <h1>hello world react</h1>
      <FunctionalComponent />
      <ClassComponent />
      <PropsExample name="João" age={25} />
    </>
  )
}

export default App
