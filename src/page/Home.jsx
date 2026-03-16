import React, { useState } from 'react'
import { Card } from '../components/Card'
import { usePost } from '../context/PostContext'
import { Pagination } from '../components/Pagination';
import { Reader } from '../components/Reader';
import { Form } from '../components/Form';

export const Home = () => {
    const {filtered,setAllPost,show,setShow,editName,editId,setEditId}=usePost();
    const[layout,setLayout]=useState("flex");
    const handleSave=()=>{
        if(editName.trim()=="") return;
        setAllPost(prev=>prev.map((data)=>
        data.id==editId?{...data,title:editName}:data
        ));
        setEditId(null);
    }
  return (
    <>
    {
            (show)&&<Form />
        }
    <div style={{padding:"50px"}}>
           
        <div className='content-wrap'>  
          
        <Reader design={setLayout} show={setShow}/>
       
     
        <div className={layout}>
        <Card post={filtered} save={handleSave}/>
        </div>
        </div>
        <Pagination/>
    </div>
    </>
  )
}
