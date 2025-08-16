import express from 'express'
import cors from 'cors'
import {PrismaClient} from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
app.use(cors())
app.use(express.json())

app.get('/', (req,res) => {
    res.send('welcome to the servey app backend')
})

app.get('/responses', async (requestAnimationFrame,res) =>
{
    try{
        const responses = await prisma.response.findMany({
            orderBy:{ createdAt: 'desc'},
        })
        res.json(responses)
    } catch (error) {
        console.error(error)
        res.status(500).json({error:
            'Internal Server Error'})
    }
})

app.post('/response', async (req,res) =>
{
    const { question,answer} = req.body

    if(!question || !answer) {
        return res.status(400).json({ error: 'Missing field'})
    }
    try {
        const saved = await 
        prisma.response.create({data: {question,answer}})
        res.status(201).json(saved)
    } catch (error) {
        console.error(error)
        res.status(500).json({error: 'Database error'})
    }
})

app.listen(3000,() => {
    console.log('backend is running on http://localhost:3000')
})