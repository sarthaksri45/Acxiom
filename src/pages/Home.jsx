import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className='w-full h-screen text-white bg-black'>
      <h1 className='text-center text-7xl pt-5'>Library Management System</h1>
      <div className='flex justify-center gap-5 mt-20'>
        <Link to='/user'>
        <button className='w-100 h-100 bg-amber-600 text-2xl cursor-pointer hover:text-4xl transition-all'>USER Login</button>
        </Link>
        <Link to='/admin'>
        <button className='w-100 h-100 bg-blue-500 cursor-pointer text-2xl hover:text-4xl transition-all'>ADMIN Login</button>
        </Link>
      </div>
    </div>
  )
}

export default Home
