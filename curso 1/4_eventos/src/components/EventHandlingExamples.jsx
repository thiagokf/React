import React from 'react'
import { useState } from 'react'
const EventHandlingExamples = () => {
    const handleClick = () => {
        alert(`olárr`)
    }

    const handleGreet= (name) => {
        alert(`oi ${name}`)
    }
    
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Enviado ${name}!`)
    }

  return (
    <div>
        <button onClick={() => alert('oi')}>clique aqui</button>
        <button onClick={handleClick}>clique aqui2</button>
        <br/>
        <button onClick= {() => handleGreet("nick")}>Dizer ola nick</button>
        <button onClick= {() => handleGreet("taigo")}>Dizer ola taigo</button>
        <br />
        <form onSubmit={handleSubmit}>
            <input 
            type="text" 
            value ={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Digite seu nome" />
            <input type="submit" value="enviar" />
        </form>
    </div>
  )
}

export default EventHandlingExamples
