import React from 'react'
import './TodoHeader.css'

const TodoHeader = () => {
  return (
    <header className="TodoHeader">
        <h3>오늘은 📆</h3>
        <h1>{new Date().toDateString()}</h1>
    </header>
  )
}

export default TodoHeader