import React, { useState } from "react";
import "./Todo.css";
import { RiDeleteBin6Line } from "react-icons/ri";
import { IoMdDoneAll } from "react-icons/io";

function Todo() {
    const [todo,setTodo]=useState("")
    const [inputs,setInputs]=useState([])
    const handleSubmit=(e)=>{
        e.preventDefault()
    }
    const addTodoList =()=>{
        setInputs([...inputs,{list:todo , id:Date.now() , status:false}])
        console.log(inputs)
        setTodo('')
         
    }
    const OnDelete=(id)=>{
        setInputs(inputs.filter((f)=>f.id!==id))

    }
    const OnDone=(id)=>{
        let done=inputs.map((todo)=>{
            if(todo.id===id){
                return ({...todo,status:!todo.status})
            }
            return todo

        })
        setInputs(done)
    }
  return (
    <div className="todo-container">
        <h2>To-Do List</h2>
        <form className="form-group" onSubmit={handleSubmit}>
            <input type="text" value={todo} placeholder="Add a new task" 
            className="form-control" onChange={(event)=>setTodo(event.target.value)} />
            <button type="submit" onClick={addTodoList}>Add</button>
        </form>
        <div className="todo-list">
          <ul>
            {inputs.map((todo)=>(
                <li className="list-item">
                    <div className="list-item-content" id={todo.status ?'list-item':''}>{todo.list}</div>
                <span>
                    <IoMdDoneAll className="list-item-icon" id='done'title="complete" onClick={()=>OnDone(todo.id)} />
                    <RiDeleteBin6Line className="list-item-icon" id='delete' onClick={()=>OnDelete(todo.id)} />
                    
                    </span></li>))

            }
          </ul>
        </div>
      
    </div>
  );
}

export default Todo;
