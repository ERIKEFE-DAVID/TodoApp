import { useState,useEffect } from 'react'

import './App.css'
import { TodoApp } from './Components/TodoApp'


 export default function App() {
const [todo, setTodo] = useState(() => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
});

const[newTodo,setNewTodo] = useState('')
const[editId,setEditId] = useState(null)
const [editText,setEditText] = useState('')

useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todo));
}, [todo]);


const handleAdd = (e)=>{
 e.preventDefault()
 if(!newTodo.trim()) return;
 setTodo([...todo, {
  id: Date.now(),
  text: newTodo,
  completed:false
 }])
 setNewTodo("")
}

const handleDelete = (idtoDelete)=>{
  const filtered = todo.filter((t)=>t.id !== idtoDelete )
  setTodo(filtered)
} 

const handleEdit = (t)=>{
   setEditId(t.id)  
   setEditText(t.text)
  }

   const handleSave = (e)=>{
    e.preventDefault()
  const saved = todo.map((t)=>(
    t.id === editId? {...t, text:editText}:t   
  ))
  setTodo(saved)
  setEditId(null)
  setEditText('')
 }

 

 const handleCheck = (idtocheck)=>{
  const check = todo.map((t)=>(
    t.id === idtocheck? {...t, completed:!t.completed}:t
  ))
  setTodo(check)
 }



  return (
    <>
    <TodoApp 
    handleAdd={handleAdd} 
    handleDelete={handleDelete} 
    handleEdit={handleEdit} 
    handleSave={handleSave} 
    handleCheck={handleCheck}
    newTodo = {newTodo}
    todo = {todo}
    editId = {editId}
    editText = {editText}
    setEditText= {setEditText}
    setNewTodo = {setNewTodo}
     />
    </>
  )
}

