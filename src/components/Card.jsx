import React, { useContext } from 'react'
import { usePost } from '../context/PostContext'

export const Card = ({post,save}) => {
    const {handleDelete,editId,setEditId,editName,setEditName,search,setSearch}=usePost();
    const handleEdit=(id,title)=>{
        setEditId(id);
        setEditName(title);
    }
  return (
    <div className='card-container'>
        <input placeholder='Search...'
             value={search}
             onChange={(e)=>setSearch(e.target.value)}/>
        <div className='card'>
             
            {
            post.map((data)=>(
                <div className='c-content'>
                    {
                        (editId==data.id)?(
                       <> 
                       <input 
                       placeholder='Edit text..'
                       value={editName}
                       onChange={(e)=>setEditName(e.target.value)}/>
                       <button onClick={save}>Save</button>
                       </>):
                <h2>{data.title}</h2>
                    }
                <p>{data.body}</p>
                
                <button onClick={()=>handleEdit(data.id,data.title)}>Edit</button>
                <button className="close" onClick={()=>{handleDelete(data.id)}}>X</button>
                </div>
            ))
        }
        </div>
    </div>
  )
}
