export default function ChatTextBox(){
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>){
    if(event.key === "Enter"){
      alert("Enter key pressed");
      fetch("http://localhost:3000/message")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        alert(data.message);
      })
      .catch((error) => {
        console.error("There was a problem with the fetch operation:", error);
      });
    }
  }
  return(
    <>
      <div className="flex-[0_0_auto] self-center m-5">
        <input type="text" placeholder={"Message"} size={100}
               className="border-black border rounded-xl"
               onKeyDown={handleKeyDown}/>
      </div> 
    </>
    );
}