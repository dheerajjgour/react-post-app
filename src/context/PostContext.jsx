import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const PostContext = createContext();

export const usePost = () => useContext(PostContext);

export const PostProvider = ({ children }) => {
  const[search,setSearch]=useState("");
  const [allPost, setAllPost] = useState([]);
  const[currentPage,setCurrentPage]=useState(1);
  const postPerPage=3;

  const start=(currentPage-1)* postPerPage;
  const end= start + postPerPage;
  const[show,setShow]=useState(false);
  const searched=allPost.filter((data)=>data.title.toLowerCase().includes(search.toLowerCase()));
  const filtered=searched.slice(start,end);
    const totalPage=Math.ceil(searched.length/postPerPage);
  const[editId,setEditId]=useState(null);
  const[editName,setEditName]=useState("");
  const pages=[
    currentPage-1,
    currentPage,
    currentPage+1
  ].filter((page)=>page>0 && page<=totalPage);
  const handleDelete=(index)=>{
    setAllPost(prev=>prev.filter((data)=>data.id!=index));
  }
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => setAllPost(res.data));
  }, []);

  return (
    <PostContext.Provider value={{search,setSearch,editName,setEditName, editId,setEditId,allPost,show,setShow,pages,totalPage,currentPage,filtered,setCurrentPage, setAllPost,handleDelete }}>
      {children}
    </PostContext.Provider>
  );
};