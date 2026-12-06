
import { useState ,useRef} from 'react'
import { useFetch } from './useFetch';
const Comment = () => {
   
    const [newcomments,newsetComments] = useState("");

const { data: comment, setData: setComment, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/comments?_limit=5"
  ); 
 
           //useRef         
         const inputRef = useRef(null);

       const com = (e) =>{      
        e.preventDefault();
        if (!newcomments.trim()) return;

        const newObj = {
            id : Date.now() ,
            body : newcomments
        }
        setComment([...comment,newObj])
        newsetComments("")


         //useRef  
        inputRef.current.focus();
    }  
    
     const commentdlt = (selectedId) => {
     setComment(comment.filter((items) => items.id !== selectedId))
     }


    if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">Error: {error}</p>;

  return (
    <div className='flex justify-center items-center min-h-screen bg-slate-200 '>

    <div className='w-full  bg-slate-200 p-4 flex flex-col max-w-md rounded-lg'>
   <form onSubmit={com} >
                    
                        
     <input type="text" ref={inputRef} placeholder='any Commnents?' value={newcomments} onChange={(e) => newsetComments(e.target.value)}/>
     <button type='submit' className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white cursor-">Submit</button>
   </form>
 
     <div className=''>
      <ul className="flex w-full flex-col gap-2">
            {comment.map((item) =>( 
                <li key={item.id} className='bg-slate-300 text-center px-3 py-2 '>
                     {item.body}
                     <button onClick={() => commentdlt(item.id)} className='p-1 bg-slate-50 rounded'>Delete</button>
                </li>
            ))}
      </ul>
      </div>
      </div>
          
    </div>
  )
}

export default Comment