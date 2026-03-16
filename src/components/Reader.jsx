import React from 'react'

export const Reader = ({design,show}) => {
  return (
    <div className='reader'>
        <h2>Reader</h2>
        <button onClick={()=>design((prev)=>(prev=="grid"?"flex":"grid"))}>Toggle</button>
        <button onClick={()=>show((prev)=>!prev)}>We are listning</button>
    </div>
  )
}
