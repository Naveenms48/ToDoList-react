import { useState } from "react"

const ToDoList = () => {

    const [tasks,setTasks] = useState([])
    const [input,setInput] = useState("")

    function handleChange(e){
        setInput(e.target.value)
    }

    function handleAdd(){
        if(input.trim() !== ""){
            setTasks(t => [...t,input])
            setInput('')
        }
    }

    function handleDelete(index){
        const updatedTask = tasks.filter((_,i) => index !== i)
        setTasks(updatedTask)
    }

    function handleMoveup(index){
        if(index > 0){
            const updatedTask = [...tasks];
            [updatedTask[index],updatedTask[index-1]] = [updatedTask[index-1],updatedTask[index]]
            setTasks(updatedTask)
        }
    }
    
    function handleMovedown(index){
        if(index < tasks.length-1){
            const updatedTask = [...tasks];
            [updatedTask[index],updatedTask[index+1]] = [updatedTask[index+1],updatedTask[index]]
            setTasks(updatedTask)
        }
    }

    
  return (
    <div className="to-do-list">
      <h1>ToDoList App</h1>
      <div>
        <input type="text" value={input} onChange={handleChange} placeholder="Enter a Task"/>
        <button className="add-btn" onClick={handleAdd}>Add</button>
      </div>
      <ol>
        {tasks.map((task,index)=> 
            <li key={index}>
                <span className="task">{task}</span>
                <button className="del-btn" onClick={() => handleDelete(index)}>Delete</button>
                <button className="move-btn" onClick={() => handleMoveup(index)}>☝</button>
                <button className="move-btn" onClick={() => handleMovedown(index)}>👇</button>
            </li>)}
      </ol>  
    </div>
  )
}

export default ToDoList
