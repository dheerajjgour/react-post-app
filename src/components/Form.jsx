import React from 'react'
import { usePost } from '../context/PostContext'

export const Form = () => {
    const {setShow}=usePost();
  return (
    <div className='form'>
      <div className='form-container'>
        <h2>Thank you for taking the time!</h2>
        <form>
            <p>Please provide the below details!</p>
            <label>First Name:</label>
            <input placeholder='john'></input>
            <label>Last name</label>
            <input placeholder='Doe'></input>
        </form>
        <button className="close" onClick={()=>{setShow(prev=>!prev)}}>X</button>
        </div>
    </div>
  )
}
