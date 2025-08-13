import React, { useState } from 'react'

const ToDoList3 = () => {

    const [items,setItems] = useState([])
    const [newItem,setNewItem] = useState('')
    const [edit,setEdit] = useState(false)
    const [curr,setCurr] = useState(null)

    let handleChange = (e) => {
        setNewItem(e.target.value)
    }

    let handleAdd = () => {
        if(edit){
            let newlist = items.map((item) => item.id === curr ? {...item,text:newItem} : item)
            setCurr(null)
            setEdit(false)
            setNewItem('')
            setItems(newlist)
        }
        else{
            if(newItem!==''){
            setItems( [...items,{id:items.length+1,text:newItem}])
            setNewItem('')
        }}
    }

    let handleEdit = (id) => {
        let editlist = items.find((item) => item.id === id)
        setCurr(id)
        setEdit(true)
        setNewItem(editlist.text)
    }

    let handleDelete = (id) => {
        let deletelist = items.filter((item) => item.id !== id)
        setItems(deletelist)
    }

  return (
    <div className='to-do-list'>
        <h1>ToDoList - React</h1>
        <input type="text" value={newItem} onChange={handleChange} />
        <button onClick={handleAdd}>Add</button>

        <ul>
            {
                items.map((item) => 
                <li key={item.id}>
                    <h4>{item.text}</h4>
                    <button onClick={()=>handleEdit(item.id)}>Edit</button>
                    <button onClick={()=>handleDelete(item.id)}>Delete</button>
                </li>
                )
            }
        </ul>
    </div>
  )
}

export default ToDoList3
