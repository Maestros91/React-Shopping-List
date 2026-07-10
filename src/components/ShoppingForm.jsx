import { useState } from "react";

function ShoppingForm({onAddItem, onClearAll}){

    const [inputValue, setInputValue] = useState("");
    const handleChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleSubmit = () => {
        
        if(inputValue.trim() === ""){
            return;
        }
        
        onAddItem(inputValue);
        setInputValue("");
    };



    return(

        <div className="inputField d-flex gap-2">
            <input
                className="form-control"
                onChange={handleChange}
                value={inputValue}
            />
            <button
                className="btn btn-primary"
                onClick={handleSubmit}
            >
                Add
            </button>
            <button
                className="btn btn-danger"
                onClick={onClearAll}
            >
                Clear
            </button>
        </div>

    );

}; export default ShoppingForm