import React, { useState } from 'react'
import { usePost } from '../context/PostContext'

export const Pagination = () => {
    const {setCurrentPage,pages,currentPage,totalPage}=usePost();
  return (
    <div className='pagination'>
        <button onClick={()=>setCurrentPage(prev=>prev-1)}
            disabled={currentPage==1}>Prev</button>
        <div>
            {
            pages.map((page)=>(
                <button onClick={()=>setCurrentPage(page)}>{page}</button>
            ))
        }
        </div>
        <button onClick={()=>setCurrentPage(prev=>prev+1)}
            disabled={currentPage==totalPage}>Next</button>

    </div>
  )
}
