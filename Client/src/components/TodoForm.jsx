import React, { useState } from 'react'

function TodoForm({ onAdd, onUpdate, editTitle, setEditTitle, editingTodo, setEditingTodo}) {

    const [title, setTitle] = useState('')

    const submitHandler = async (e) => {
        e.preventDefault();
        if(!editTitle.trim())
            return alert('Enter a todo');

        if(editingTodo){
            onUpdate(editingTodo._id , editTitle);
            setEditingTodo(null);
            setEditTitle('')
        }else{
            onAdd(editTitle);
            setEditTitle('')
        }
       } 

   
    return (
        <div>
            <form onSubmit={(e) => { submitHandler(e) }}>
                <div className='todo-items'>
                    <input value={editTitle} onChange={(e) => { setEditTitle(e.target.value) }} type='text' placeholder='Enter your task' />
                    <button>{editingTodo ? 'Update' : 'Add'}</button>
                </div>
            </form>
        </div>
    )
}

export default TodoForm