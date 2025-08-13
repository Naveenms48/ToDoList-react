import { useState, useSyncExternalStore } from "react"
import { RiDeleteBin6Fill } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";
import { IoMdAddCircle } from "react-icons/io";
import { FaSave } from "react-icons/fa";

const ToDoList1 = () => {

    const [items,setItems] = useState([])
    const [edit,setEdit] = useState(false)
    const [newItem,setNewItem] = useState('')
    const [curr,setCurr] = useState(null)

    let handleChange = (e) => {
        setNewItem(e.target.value)
    }

    let handleAdd = () => {
        if(edit){
            let newList = items.map((item) => item.id === curr ? {...item,text:newItem} : item)
            setCurr(null)
            setEdit(false)
            setNewItem('')
            setItems(newList)
        }
        else{
            if(newItem !== ''){
                setItems([...items,{id:items.length+1,text:newItem}])
                setNewItem('')
            }
        }
    }

    let handleEdit = (id) => {
        let editList = items.find((item) => item.id === id)
        setEdit(true)
        setCurr(id)
        setNewItem(editList.text)
    }

    let handleDelete = (id) => {
        let undeletedList = items.filter((item) => item.id !== id)
        setItems(undeletedList)
    }

  return (
    <div className="to-do-list">
      <h1>ToDoList 1</h1>
      <input type="text" onChange={handleChange} value={newItem}  />
      <button className="add-btn" onClick={handleAdd}> {edit ? <FaSave/> : <IoMdAddCircle/>} </button>
      <ul>
        {
            items.map((item) =>
                <li key={item.id}>
                    <span className="text"> {item.text} </span>
                    <button className="edit-btn" onClick={()=>handleEdit(item.id)}><FaEdit/></button>
                    <button className="del-btn" onClick={()=>handleDelete(item.id)}><RiDeleteBin6Fill/></button>
                </li>
            )
        }
      </ul>
    </div>
  )
}

export default ToDoList1
