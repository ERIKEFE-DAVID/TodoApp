import { useState } from "react";

export const ShoppingList = () => {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");
 const [editId, setEditId] = useState(null);   // which item is in edit mode
const [editText, setEditText] = useState(""); // the text inside the edit input



  const handleEdit = (item) => {
   setEditId(item.id)
   setEditText(item.text)
};
const handleSave = () => {
  const updatedTodos = items.map((item) => {
    if (item.id === editId) {
      return { ...item, text: editText, completed:false }; // keep id, change text
    }
    return item;
  });
  setItems(updatedTodos);
  setEditId(null);
  setEditText("");
};


  const handleAdd = (e) => {
    e.preventDefault();
    if (newItem.trim() === "") return;

    const item = { id: Date.now(), text: newItem,completed:false }; // unique ID
    setItems([...items, item]);
    setNewItem("");
  };

  const handleDelete = (idToDelete) => {
    setItems(items.filter((item) => item.id !== idToDelete));
  };

  const handleToggle = (toggleIndex)=>{
    const todos = items.map((item)=>(
        item.id === toggleIndex?{...item,completed:!item.completed}: item
    ))
          setItems(todos)
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Shopping List</h1>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Enter item"
          className="border p-1 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white px-2 py-1 rounded">
          Add
        </button>
      </form>

      <ul className="mt-4 list-disc pl-6">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-2">
            {editId === item.id?
            (
            <>
            <input
            value={editText}
            onChange={(e)=>setEditText(e.target.value)}            
            />
            <button onClick={handleSave}>✅</button>
            </>
            )
            :
            (
            <>
            <input
            type="checkbox"
            checked={item.completed}
            onChange={()=>handleToggle(item.id)}
            />
            {item.text}
            <button onClick={() => handleEdit(item)}>📝</button>
            <button onClick={() => handleDelete(item.id)}>🗑️</button>
            </>
            )
            }  
          </li>
        ))}
      </ul>
    </div>
  );
};
