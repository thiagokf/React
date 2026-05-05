import e from 'express';
import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors'
requite ('dotenv').config()

const app = express()

app.use(express.json())
app.use(cors())

// conexao com mongo
const mongoURL = process.env.DATABASE_URL

mongoose.connect(mongoURL)
    .then(() => console.log("banco de dados conectado"))
    .catch(err => console.error("erro ao conectar com o banco", err))

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true},
    age: { type: String, required: true},
    email: { type: String, required: true, unique: true}
});

const User = mongoose.model('User', UserSchema);
User.syncIndexes(); // Isso remove índices que não estão no seu Schema atual

// criar API de usuarios

// 1) criar usuario (ok!)
app.post('/usuarios', async (req, res) => {
  const { name, age, email } = req.body;

  try {
    const newUser = new User({ name, age, email });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao salvar usuário', error: err });
  }
});

// 2) listar usuario
app.get('/usuarios', async (req, res) => {
    try {
        let users = []
        if (req.query.name){
            users = await User.find({
                name: req.query.name
            })
            res.status(200).json(users)
        } else{
            const usuarios = await User.find();
            res.status(200).json(usuarios); 
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Erro ao buscar usuários', error });
    }
})

// 3) editar usuario
app.put('/usuarios/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const users = req.body;
        const user = await User.findByIdAndUpdate(id, users, { returnDocument: 'after' })

        if (!user) {
            res.status(404).json({message: 'Usuario não encontrado'})
        }
        res.status(200).json(user)
    }
    catch {
        res.status(500).json({message: 'Erro ao atualizar usuario', error})
    }
})

// 4) deletar usuario
app.delete('/usuarios/:id', async (req, res) =>{
    try {
        const { id } = req.params;
        const users = req.body;
        
        const user = await User.findByIdAndDelete(id, users, { returnDocument: 'after'})
        console.log(user)
        if (!user) {
            res.status(404).json({message: 'Usuario não encontrado'})
        }
        res.status(200).json({message: 'Usuario deletado!'})
    }
    catch(error) {
        res.status(500).json({message: 'Erro ao deletar usuario', error})
    }
})
// Rodar o servidor
app.listen(3000, () => {
    console.log(`Servidor rodando na porta 3000`)
}) 