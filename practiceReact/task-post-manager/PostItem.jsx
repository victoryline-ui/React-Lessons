import { useState } from "react"
import { Link } from "react-router-dom"

const PostItem = ({user,handleDlt,item,handleEdit}) => {
  const [isEditing,setIsEditing] = useState (false)
  const [editTitle,setEditTitle] = useState (user.title)

const handleSave = () =>{
  if (!editTitle.trim()) return;
  handleEdit(user.id,editTitle)
  setIsEditing(false)
}

const handleCancel = () =>{
  setEditTitle(user.title)
  setIsEditing(false)
}

  return (
    <li>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      ) : (
        <>
          <Link to={`/posts/${user.id}`}>{user.title}</Link>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => handleDlt(user.id)}>Delete</button>
        </>
      )}
    </li>
  )
}

export default PostItem
