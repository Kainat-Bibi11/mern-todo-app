import React from 'react'
import { LuPencil } from "react-icons/lu";
import { AiFillDelete } from "react-icons/ai";
function TodoList({ todo, onDelete , onEdit}) {
  return (
    <div >

      {todo.map((item, idx) => {
        return <div key={idx} className='todo-list'>
          <p>{item.title}</p>
          <div className='todo-btn'>
            <LuPencil onClick={()=>onEdit(item)}/>
            <AiFillDelete onClick={() => onDelete(item._id)} />
          </div>
        </div>
      })}




    </div>
  )
}

export default TodoList