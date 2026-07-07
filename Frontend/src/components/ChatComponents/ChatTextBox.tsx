export default function ChatTextBox(){
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>){
    if(event.key === "Enter")
      alert("Enter key pressed");  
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