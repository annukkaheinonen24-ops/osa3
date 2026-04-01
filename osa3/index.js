const express = require('express')
const morgan = require('morgan')
const app = express()
const cors = require('cors')


app.use(express.json())
app.use(morgan('tiny'))
app.use(cors())

let persons = [
  {
    id: "1",
    content: "Arto Hellas",
    number: "040-123456"
  },
  {
    id: "2",
    content: "Ada Lovelace",
    number: "39-44-5323523"
  },
  {
    id: "3",
    content: "Dan Abramov",
    number: "12-43-234345"
  },
  {
    id: "4",
    content: "Mary Poppendieck",
    number: "39-23-6423122"
  },
  {
    id: "5",
    content: "Maija Mallinen",
    number: "123-456-111234"
  },
  {
    id: "6",
    content: "Erkki Esimerkki",
    number: "777-888-999999"
  }
]


app.get('/', (request, response) => {
  response.send('<h1>Hello World!</h1>')
})

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/info', (request, response) => {
    const sum = persons.length
    const moment = new Date()

    response.send(`
    <p>Phonebook has info for ${sum} people</p>
    <p>${moment}</p>
  `)
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(person => person.id === id)
  if (person) {
    response.json(person)
  } else {
    response.status(404).end()
  }
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id

  persons = persons.filter(person => person.id !== id)

  response.status(204).end()
})

const randomId = () => {
    return String(Math.floor(Math.random() * 10000))
}

app.post('/api/persons', (request, response) => {
    const body = request.body
    
    if (!request.body.content){

        return response.status(400).json({ 
            error: 'name missing' 
        })
    } else if (!request.body.number){

        return response.status(400).json({ 
            error: 'number missing' 
        })
    } 

    for (let i = 0; i < persons.length; i++) {
        if (persons[i].content == request.body.content){

            return response.status(400).json({ 
            error: 'name must be unique' 
        })
        }
    }

    const person = {
        content: body.content,
        number: body.number,
        id: randomId(),
    }

    persons = persons.concat(person)
    response.json(person)
})




const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})