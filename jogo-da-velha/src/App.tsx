import { useState } from 'react'
import './App.css'
import Casa from './components/Square'

type SquareValue = 'X' | 'O' | null

type Squares = SquareValue[]

function Board() {
  const [squares, setSquares] = useState<Squares>(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)

  function calculateWinner(squares: Squares): SquareValue {
    const winLines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]

    for (let i = 0; i < winLines.length; i++) {
      const [a, b, c] = winLines[i]
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a]
      }
    }

    return null
  }
  
  function handleClick(index: number) {
    if (squares[index] || calculateWinner(squares)) {
      return
    }

    const nextSquares = squares.slice()
    nextSquares[index] = isXNext ? 'X' : 'O'

    setSquares(nextSquares)
    setIsXNext(!isXNext)
  }

  const winner = calculateWinner(squares)
  const status = winner
    ? `Vencedor: ${winner}`
    : `Vez de ${isXNext ? 'X' : 'O'}`

  function reiniciar() {
    setSquares(Array(9).fill(null))
    setIsXNext(true)
  }

  return (
    <div className='body'>
      <h3>{status}</h3>
      <div className='board-row'>
        <Casa value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Casa value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Casa value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className='board-row'>
        <Casa value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Casa value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Casa value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className='board-row'>
        <Casa value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Casa value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Casa value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
      <button className='restart-button' onClick={reiniciar}>
        Reiniciar
      </button>
    </div>
  )
}

export default Board
