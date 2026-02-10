import React from 'react'
import {communityPosts} from './../data/BoardPost.js'
import './styles/Board.css'
const Board = () => {
  return (
    <section className='Board-section'>
      <ul className='card-list'>
        {communityPosts.map((c)=>(
          <li className='card' key={c.id}>
            <h4>{c.title}</h4>
            <p>{c.content}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Board