function Clicker() {
  const handleClick =() => {
    alert("You Clicked the button!");
  };

  return(
    <div style= {{backgroundColor: "black"}}>
  <button onClick={handleClick}>Inbox</button>;

</div>
);

}


export default Clicker;