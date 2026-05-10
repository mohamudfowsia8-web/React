import { useState } from "react";
import { useRef } from "react";

function UncontrolledInput() {
  const inputRef = useRef();
const [Surname, SetSurName] = useState("");
  const handleSubmit = () => {
    
    alert("Enered Name: " +inputRef.current.value);
    SetSurName(e.target.value);
  };

  return (
    
    <div>
      <p>(surname) </p>
      <input type="text"ref={inputRef} />
      <input type="text"onChange={handleSubmit} /> 
      <button onClick={handleSubmit}>Show Name </button>
        
      
      </div>
    
  );
}
export default UncontrolledInput;