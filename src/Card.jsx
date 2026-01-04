import React from 'react'

const Card = (e) => {
    console.log(e)
  return (
    <div className=' Card flex flex-col  bg-amber-50'>
        <h1 className='text-3xl' >{e.value.username}</h1>
        <p className=''>{e.value.email}</p>
    </div>
  )
}

export default Card