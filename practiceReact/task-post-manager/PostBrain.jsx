import  {useState,useEffect} from 'react'
import PostSearch from './PostSearch';
import PostForm from './PostForm'
import PostItem from './PostItem';

const PostBrain = () => {
const [post,setPost] = useState ([]);
const [loading,setLoading] = useState (true)
const [error,setError] = useState (null);
const [search,setSearch] = useState ("");  

const [addTitle,setAddTitle] = useState ("");
const [addBody,setAddBody] = useState ("");


useEffect(() =>{
    const list = async () =>{
     try {
       const res = await fetch ("https://jsonplaceholder.typicode.com/posts?_limit=10")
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

const filtered = post.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))

const addPost = async (e) =>{
  e.preventDefault()
  if(!addBody.trim() || !addTitle.trim()) return;

   const res = await fetch ("https://jsonplaceholder.typicode.com/posts",{
    method : "POST",
   headers : {"Content-Type" : "application/json"},
   body : JSON.stringify({title : addTitle,body : addBody ,userId: 1})
   })

   const data = await res.json();

   setPost([data,...post])
   setAddTitle("");
   setAddBody("");

}

const handleDlt = async (selecId) =>{
  const res = await fetch (`https://jsonplaceholder.typicode.com/posts/${selecId}`,{
    method : "DELETE"
  })
   setPost(post.filter((item) => item.id !== selecId))

}

const handleEdit = async(id,newTitle) => {
  const res = await fetch (`https://jsonplaceholder.typicode.com/posts/${id}`,{
   method : "PATCH",
   headers : {"Content-Type": "application/json"},
   body : JSON.stringify({title : newTitle})
  })

  setPost(post.map((item) => item.id === id ? {...item , title : newTitle} :item))
}

if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error}</p>;

  return (
    <div className='flex justify-center items-center min-h-screen bg-slate-50'>
     <div className="flex w-full max-w-md flex-col gap-4 rounded-xl bg-slate-200 p-6 shadow-md">
     
      <PostSearch search={search} setSearch={setSearch}/>
      <PostForm addBody={addBody} setAddBody={setAddBody} addTitle={addTitle} setAddTitle={setAddTitle} addPost={addPost} />
      

    <ul className="flex flex-col gap-3">
        {filtered.map((user) =>(
            <PostItem handleEdit={handleEdit} user={user} key={user.id} handleDlt={handleDlt}/>
        ))}
    </ul>
    </div>

    </div>
  )
}

export default PostBrain
