import React from 'react'
import { useState, useEffect } from 'react'



const UseEffectsExamples = () => {
    const [count, setCount] = useState(0)
    const [count2, setCount2] = useState(0)

    // sem dependencias (roda sempre)
    useEffect(()=> {
        console.log("rodou e1!")
    })

    // com deendencias vazias / array vazio (roda uma vez no site)
    useEffect(()=> {
        console.log("rodou e2!")
    }, [])

    //com dependencias (roda sempre que uma condicao acontecer)
    useEffect(()=> {
        console.log("rodou e3!")
    }, [count])

    //usestate ativa re-renderizacao 

  return (
    <div>
        <p>{count}</p>
        <button onClick={() => setCount(count + 1)}>Aumentar contador</button>
        <p>{count2}</p>
        <button onClick={() => setCount2(count2 + 1)}>Aumentar contador</button>
    </div>
  )
}

export default UseEffectsExamples