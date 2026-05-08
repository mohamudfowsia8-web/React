function Clicker() {
  const handleClick =() => {
    alert("You Clicked the button!");
  };

  return(
    <div style= {{backgroundColor: "black"}}>
  <button onClick={handleClick}>Click me</button>;

</div>
);

}


export default Clicker;