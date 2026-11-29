import { useState,useEffect } from "react";
import { useParams, Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
const PostDetails = () => {
    const [post,setPost] = useState (null);
    const [loading,setLoading] = useState (true)
    const [error,setError] = useState (null);
   const {id} = useParams();

   
useEffect(() =>{
    const list = async () =>{
     try {
       const res = await fetch (`https://jsonplaceholder.typicode.com/posts/${id}`)
       if(!res.ok) throw new Error ("Failed to fetch posts")
       const data = await res.json()
       
       setPost(data)

}catch(err){
 setError(err.message)
}finally{
setLoading(false)
}}
list()
},[])

const navigate = useNavigate();
const navi = () =>{
navigate("/posts")
}
if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error}</p>;

  return (
    <div>
         
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      <button onClick={navi}>Back to Post</button>

    </div>
  )
}

export default PostDetails