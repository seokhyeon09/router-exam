import React from 'react'
import { Link } from 'react-router-dom'
import { communityPosts } from './../data/BoardPost.js'
import './styles/Board.css'

const Board = () => {
  return (
    <section className='Board-section'>
      <h2 className='board-title'>COMMUNITY BOARD</h2>
      <ul className='card-list'>
        {communityPosts.map((c) => (
          <li key={c.id}>
            <Link to={`/board/${c.id}`} className='card'>
              <span className='card-id'>{c.id}</span>
              <h4>{c.title}</h4>
              <p>{c.content}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Board