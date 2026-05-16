import React from 'react'
import TodoHeader from '../components/todo/TodoHeader'
import TodoEditor from '../components/todo/TodoEditor'
import TodoList from '../components/todo/TodoList'
import './styles/Todo.css'

const Todo = () => {
  return (
    <div className='todo'>
          <TodoHeader />
          <TodoEditor />
          <TodoList />
    </div>
  )
}

export default Todo