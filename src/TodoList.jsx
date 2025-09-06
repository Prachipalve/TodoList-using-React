import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function TodoList() {
    let [todos, setTodos] = useState([{task: "Code", id: uuidv4(), isDone: false}]); //array - store tasks (first task - default - "Code")
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos((prevTodos) => {
            return [...prevTodos, {task: newTodo, id: uuidv4(), isDone: false}];
        });
        setNewTodo("");
    }

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    }

    let deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id != id));
    }


    let doneTodo = (id) => {
        setTodos((prevTodos) => 
            prevTodos.map((todo) => {
            if (todo.id === id) {
                return {
                ...todo,
                isDone: !todo.isDone,
                }
            } else {
                return todo;
            }
        }));
    }

    return ( 
        <div>
            <input placeholder="Add a task" value={newTodo} onChange={updateTodoValue} style={{height: "30px", width: "200px"}}></input> <br/><br/>
            <button onClick={addNewTask}>Add task</button>
            <br/><br/> <hr/>
            <h3>Todo List</h3> <hr/>
            <ul>
                {todos.map((todo) => {
                    return (
                    <li key={todo.id}>
                        <span 
                        style={{textDecoration: todo.isDone ? "line-through" : "none"}}>
                            {todo.task}
                        </span> 
                        &nbsp; &nbsp; &nbsp;
                        
                        <button onClick={() => {deleteTodo(todo.id)}}>Delete</button>
                        <button onClick={() => {doneTodo(todo.id)}}>Mark as Done</button>
                    </li>)
                })}
            </ul>
        </div>
    )
}