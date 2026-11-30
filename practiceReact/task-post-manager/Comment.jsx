import React from 'react'
import { useState } from 'react'
const Comment = () => {
    const [comment,setComment] = useState([])
    const [newcomments,newsetComments] = useState("");

    const com = (e) =>{
          
        e.preventDefault();
        if (!newcomments.trim()) return;

        const newObj = {
            id : Date.now() ,
            comments : newcomments
        }
        setComment([...comment,newObj])
        newsetComments("")
    }  
 
  return (
    <div className='flex justify-center items-center min-h-screen bg-slate-200 '>

    <div className='w-full  bg-slate-200 p-4 flex flex-col max-w-md rounded-lg'>
   <form onSubmit={com} >
     <input type="text" placeholder='any Commnents?' value={newcomments} onChange={(e) => newsetComments(e.target.value)}/>
     <button type='submit' className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">Submit</button>
   </form>
 
     <div className=''>
      <ul className="flex w-full flex-col gap-2">
            {comment.map((item) =>( 
                <li key={item.id} className='bg-slate-300 text-center px-3 py-2 '>
                     {item.comments}
                </li>
            ))}
      </ul>
      </div>
      </div>
          
    </div>
  )
}

export default Comment