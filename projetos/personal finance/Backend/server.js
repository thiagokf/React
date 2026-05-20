import express from 'express'
import cors from 'cors'
import db from './database.js'

const app = express()
app.use(cors())
app.use(express.json())

// adiciona transação
app.post('/transacao', async (req, res) => {
    const { title, amount, category, type, date } = req.body

    if (!title || !amount || !category || !type || !date) {
        return res.status(400).json({ erro: "dados invalidos" })
    }

    try {
        // cria a tabela no bd caso não exista
        await db.query(`
            CREATE TABLE IF NOT EXISTS transactions (
            id SERIAL PRIMARY KEY,
            title TEXT NOT NULL,
            amount FLOAT NOT NULL,
            category TEXT NOT NULL,
            type TEXT NOT NULL,
            date DATE
            )
        `);

        const querySQL = `INSERT INTO transactions (title, amount, category, type, date) VALUES ($1, $2, $3, $4, $5) RETURNING *`;
        const resultado = await db.query(querySQL, [title, amount, category, type, date]);

        return res.status(201).json(resultado.rows[0]);

    } catch (erro) {
        return res.status(500).json({ erro: 'Erro interno do servidor ao salvar transição.' });
    }
})

// lista transações
app.get('/', async (req, res) => {
    try {
        let querySQL = `SELECT * FROM transactions`;
        const { rows } = await db.query(querySQL)

        return res.status(200).json(rows)
    } catch (erro) {
        return res.status(500).json({ erro: 'Erro interno no servidor' })
    }
})

// deleta transações
app.delete('/:id', async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.status(400).json({ erro: 'transação não encontrada' })
    }
    const select = `SELECT * FROM transactions WHERE id = $1`
    const resultadoselect = await db.query(select, [id])
    console.log(resultadoselect.rows)

    try {
        const querySQL = `DELETE FROM transactions WHERE id = $1`
        const exclusão = await db.query(querySQL, [id]);

        return res.status(200).json({ message: 'Transação excluida dog' })
    } catch (erro) {
        return res.status(500).json({ erro: 'Erro ao excluir transação' })
    }
})

app.listen(3000, () => {
    console.log(`servidor rodando na porta 3000`)
})