import React from 'react'
import { useParams, Link } from 'react-router-dom' // Link 추가
import { communityPosts } from './../data/BoardPost.js'

const BoardDetail = () => {
  const { id } = useParams()

  const post = communityPosts.find((c) => c.id === Number(id))

  if (!post) {
    return (
      <div className='error-container'>
        <h2>존재하지 않는 게시글입니다.</h2>
        <Link to="/board" className='back-btn'>게시판으로 돌아가기</Link>
      </div>
    )
  }

  return (
    <div className='board-detail-container'>
      <div className='board-detail-box'>
        <h1 className='detail-title'>{post.title}</h1>
        <div className='detail-divider'></div>
        <p className='detail-content'>{post.content}</p>

        <Link to="/board" className='back-btn'>목록 보기</Link>
      </div>
    </div>
  )
}

export default BoardDetail