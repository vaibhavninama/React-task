import React from 'react'
import { useState } from 'react'
import Card from './Card'

const 
App = () => {
  const [allUser, setallUser] = useState([])

const  submitHendlar =(e)=>{
   e.preventDefault()
   console.log("done")
   setallUser([...allUser,{username,email}])
   setusername('')
   setemail('')
}
 const [username, setusername] = useState('')
const [email, setemail] = useState('')

  
  return (
    <div className= 'app bg-black  w-full h-full'>
      <form onSubmit={(e) =>{
        submitHendlar(e)
      }} >
        <input className='bg-white text-black text-sm w-3xs h-8 rounded border-none outline-none p-4' type="text"  placeholder='Enter Name' value={username} required onChange={(e)=>{
         setusername(e.target.value)
        }} />

            <input className='bg-white text-black text-sm w-3xs h-8 rounded border-none outline-none p-4'  type="email" name="email" id="emainl" placeholder='Enter email' value={email} required onChange={(e)=>{
         setemail(e.target.value)
        }}  />

            <button>Submit</button>

      </form>
      <div className=' TT'> 
      {allUser.map(function(e){
        return  <Card value={e} /> 

      })}</div>
      </div>
    
  )
}

export default 
App