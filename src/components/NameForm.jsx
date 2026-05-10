import { useState } from "react";

function App() {
  const [name, SetName] = useState("");
  const HandleChange = (e) => {
    // setName(e.target.value);
    alert(e.target.value)
 
};

  return (
    <div>
       <h2>Hello,{name || "stanger"}!</h2> 
      <input
        type="text"
        value={name}
        onChange={HandleChange}
        placeholder="Enter name"
      />

      
    </div>
  );
}

export default App;