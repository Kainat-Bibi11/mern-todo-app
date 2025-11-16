import React, { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
function App() {
  const [todo, setTodo] = useState([])

  const [editingTodo, setEditingTodo] = useState(null)
  const [editTitle, setEditTitle] = useState('')

  const handleEdit = (todo) => {
    setEditingTodo(todo)
    setEditTitle(todo.title)
  }
  //  get todo 
  const getTodo = async () => {
    try {
      const response = await fetch('http://localhost:5000/todo/get', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })
      const result = await response.json()
      setTodo(result.todo)
    } catch (error) {
      console.log(error.message)
    }
  }
  useEffect(() => {
    getTodo()
  }, [])

  // ADD Todo 
  const addTodo = async (title) => {
    try {

      const response = await fetch('http://localhost:5000/todo/add', {
        method: 'POST',
        body: JSON.stringify({ title }),
        headers: { 'Content-Type': 'application/json' }
      })
      const result = await response.json()
      console.log(result)
    } catch (error) {
      console.log(error.message)
    }
    getTodo();
  }

  // delete todo 
  const deleteTodo = async (id) => {
    try {
      const response = await fetch('http://localhost:5000/todo/delete?todoId=' + id, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      })
      const result = await response.json()
      console.log(result)
    } catch (error) {
      console.log(error.message)
    }
    getTodo()
  }

  // update todo 
  const updateTodo = async (id, newTitle) => {
    try {
      const response = await fetch('http://localhost:5000/todo/update?todoId=' + id, {
        method: 'PUT',
        body: JSON.stringify({ title: newTitle }),
        headers: { 'Content-Type': 'application/json' }
      })
      const result = await response.json()
      console.log(result);
      setEditingTodo(null)
      setEditTitle('')
    } catch (error) {
      console.log(error.message)
    }
    getTodo()
  }
  return (
    <div className='todo'>
      <h1>Your Todo App</h1>
      <TodoForm onAdd={addTodo} editTitle={editTitle} setEditTitle={setEditTitle} editingTodo={editingTodo} setEditingTodo={setEditingTodo} onUpdate={updateTodo} />
      <TodoList todo={todo} onDelete={deleteTodo} onUpdate={updateTodo} onEdit={handleEdit} />
    </div>
  )
}

export default App