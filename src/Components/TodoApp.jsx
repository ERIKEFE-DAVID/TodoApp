export const TodoApp = ({handleAdd,handleCheck,handleDelete,handleEdit,handleSave,newTodo,todo,editId,editText,setNewTodo,setEditText}) => {
  return (
    <div className="flex shadow   flex-col  justify-center items-center mx-auto w-80 p-4 my-44 rounded-xl bg-black/80 text-white border border-amber-300">
      <h1 className="text-3xl my-4 font-semibold">MY TODO LIST</h1>
      <form className="gap-4 items-center  flex " onSubmit={handleAdd}>
        <input
        type="text"
        value={newTodo}
        onChange={(e)=> setNewTodo(e.target.value)}
        className=" border rounded-md p-1 outline-0  border-amber-300"
        />
        <button type="submit"  className="bg-amber-800 rounded-md p-2">ADD</button>
      </form>
      <ul>
        {todo.map((t)=>(
        <div key={t.id} className="flex py-2 mt-4 items-center bg-amber-800 rounded-md px-2 justify-between w-72">
       
       {editId === t.id? 
       <form onSubmit={handleSave}>
       <input
       value={editText}  
       onChange={(e)=> setEditText(e.target.value)}  
       className="border-0 outline-0 w-58"
       /> 
       <button  disabled={editText.length === 0} className={` ${editText.length === 0? "cursor-not-allowed bg-black/60":"cursor-pointer bg-black "} text-sm p-1 rounded-md border border-amber-300`}>Save</button>  
       </form>
   :
      <>
      <input
      type="checkbox"
      checked={t.completed}
      onChange={()=>handleCheck(t.id)}
       className="w-4 mr-4 cursor-pointer"
      />
       <li className={`w-40 ${t.completed? "line-through text-gray-800 ":" text-white"}`} >{t.text}</li>
       <button onClick={()=>handleEdit(t)} className="ml-auto mr-2 cursor-pointer">✏️</button>
       <button onClick={()=>handleDelete(t.id) }   className="cursor-pointer">🗑️</button>
       </>
       }
       </div>    
        ))

        }
      </ul>
    </div> 
  );
}