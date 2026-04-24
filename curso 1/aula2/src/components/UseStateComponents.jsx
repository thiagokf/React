import React from 'react';
import {useState} from 'react';

// useState = hooks (gerencia estados)

// sempre que vamos alterar o valor de algo => useState
// somente leitura => var, state
const UseStateComponent = () => {
    const [count, setCount] = useState(0)

    let increment = () => {
        setCount((prevCount) => prevCount + 1)
        // setCount = count + 1
        console.log(count)
    };
    
    const [user, setUser]= useState({
        name: 'nicole',
        age: 20,
        hobbies: ["pintar", "ver tiktok", "ser bonitinha"]
    })

    let updateUserAge = () => {
        setUser((prevUser) => (
            {
                ...prevUser,
                age: prevUser.age + 1,
            }));

        console.log("user age {user.age}")
    };

    let diminuirUserAge= () => {
        setUser((prevUser) => (
            {
                ...prevUser,
                age: prevUser.age - 1,
            }))};
    return (
        <div>
            <h2>Contador</h2>
            <p>Voce clicou {count} vezes</p>
            <button onClick={increment}>Incementar</button>
            <p>
                Nome: {user.name} e
                Idade: {user.age}
            </p>

            <button onClick={updateUserAge}>Aumentar idade</button>
            <button onClick={diminuirUserAge}>Diminuir idade</button>
        </div>
    )
}

export default UseStateComponent