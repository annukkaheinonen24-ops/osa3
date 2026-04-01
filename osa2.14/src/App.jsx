import { useState, useEffect } from 'react'
import personService from './services/persons'

// Lomake uuden henkilön lisäämiseen
const PersonForm = ({ addPerson, newcontent, handlecontentChange, newNumber, handleNumberChange }) => {
  return (
    <form onSubmit={addPerson}>
      <div>
        content: <input value={newcontent} onChange={handlecontentChange} />
      </div>
      <div>
        number: <input value={newNumber} onChange={handleNumberChange} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

// Yksittäisen henkilön rivi
const SinglePerson = ({ content, number, handleDelete }) => (
  <p>
    {content} {number}
    <button onClick={handleDelete}>delete</button>
  </p>
)

// Lista kaikista henkilöistä
const Persons = ({ persons, handleDelete }) => (
  <div>
    {persons.map(person => (
      <SinglePerson
        key={person.id}
        content={person.content}
        number={person.number}
        handleDelete={() => handleDelete(person.id)}
      />
    ))}
  </div>
)

const App = () => {
  const [persons, setPersons] = useState([])
  const [newcontent, setNewcontent] = useState('')
  const [newNumber, setNewNumber] = useState('')

  // Hae henkilöt backendistä
  useEffect(() => {
    personService.getAll().then(initialPersons => setPersons(initialPersons))
  }, [])

  // Input-kenttien muutokset
  const handlecontentChange = (event) => setNewcontent(event.target.value)
  const handleNumberChange = (event) => setNewNumber(event.target.value)

  // Lisää uusi henkilö
  const addPerson = (event) => {
    event.preventDefault()

    if (persons.some(p => p.content === newcontent)) {
      alert(`${newcontent} is already added to phonebook`)
      return
    }

    const personObject = { content: newcontent, number: newNumber }

    personService.create(personObject)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewcontent('')
        setNewNumber('')
      })
  }

  // Poista henkilö
  const deletePerson = (id) => {
    const person = persons.find(p => p.id === id)
    if (!person) return

    if (window.confirm(`Delete ${person.content}?`)) {
      personService.remove(id)
        .then(() => {
          setPersons(persons.filter(p => p.id !== id))
        })
        .catch(error => {
          alert(`Information of ${person.content} has already been removed from server`)
          setPersons(persons.filter(p => p.id !== id))
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>

      <h3>Add a new</h3>
      <PersonForm
        addPerson={addPerson}
        newcontent={newcontent}
        handlecontentChange={handlecontentChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>
      <Persons persons={persons} handleDelete={deletePerson} />
    </div>
  )
}

export default App