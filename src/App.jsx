import ShoppingForm from "./components/ShoppingForm";
import { useState } from "react";
import './App.css'

function App () {

  const [items, setItems] = useState([]);

  const handleAddItem = (text) => {
    setItems([...items, text]);
  };

  const handleDeleteItem = (indexToDelete) => {
    setItems(items.filter((item, index) => index !== indexToDelete))
  }

  const handleEditItem = (indexToEdit) => {
    const newText = prompt("Change your item's name!")
    if(newText) {
      setItems(items.map((item, index) => index === indexToEdit ? newText : item));
    }
  }

  const handleClearAll = () => {
    if(items.length === 0) return;

    const confirmDelete = window.confirm('Are you sure you want to delete all items?');
    if(confirmDelete) {
      setItems([]);
    }
  };

  return(

    <div className="container mt-5 d-flex flex-column align-items-center">
      <h2 className="mb-4 text-primary">My Shopping List</h2>
      <ShoppingForm 
        onAddItem={handleAddItem}
        onClearAll = {handleClearAll}
      />
      <ol className="list-group w-100 mt-4">
        {items.map((item, index) => 
          <li className="list-group-item d-flex justify-content-between align-items-center" key={index}>{item}
            <div className="btn-group" role="group">
              <button
                className="btn btn-sm btn-outline-warning"
                onClick={() => handleEditItem(index)}>Edit</button>
              <button 
                className="btn btn-sm btn-outline-danger"
                onClick={() => handleDeleteItem(index)}>Delete</button>
            </div>
            
          </li>
          
        )}
      </ol>
    </div>

  );

} export default App