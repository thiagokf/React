import React from 'react'

const JsxExample = () => {
    const user = {
        name: 'Thiago',
        lastname: 'Furtado',
        age: 30,
        email: 'aa'
    }
    const username = 'thiagofurtado'

    function getGreeting(name){
        return `Olá, ${name}!`
    }

    const userIsLoggedIn = true;

    const userRole = 'admin';

    const users = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Charlie' }
    ]
  return (
    <div>
      <h2>Conteudo que o usuario vai receber</h2>
      {/* listando dados do usuario */}
      <p>O nome do usuario é {username}</p>
      <p>Usuario: {user.name} {user.lastname}</p>
      <p>Idade: {user.age}</p>
      <p>Email: {user.email}</p>

      <p>{getGreeting(username)}

        {/*diferenca do html*/}
        <div className="alguma-coisa">Conteudo</div>

        <button onClick={() => alert("teste")}>clique em mim</button>
        <input type="text" placeholder="Digite seu nome" />
      </p>

      {/*renderizacao condicional*/}
      {userIsLoggedIn ? (
        <p>Bem-vindo, {user.name}!</p>
        ) : (
          <p>Por favor, faça login para continuar.</p>
        )}

        <p>
          {userRole === 'admin' && <p>Você é administrador!</p>}
        </p>

        {/*renderizacao de listas*/}
        <ul>
          {users.map((user) => (
          <li key={user.id}>
            {user.id} - {user.name}
          </li>
        ))}
        </ul>
    </div>
  )
}

export default JsxExample
