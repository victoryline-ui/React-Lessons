import { Link } from "react-router-dom"

const PostItem = ({user,handleDlt,item}) => {
  return (
    <div>
       <li key={item}>
       <Link to={`/posts/${user.id}`}>{user.title}</Link>
        <button onClick={() => handleDlt(user.id)}>Delete</button>
       </li>
       
    </div>
  )
}

export default PostItem