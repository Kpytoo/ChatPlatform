export default function ChatTextBox(){
    return(
    <>
      <div className="flex-[0_0_auto] border-black border self-center m-5">
        <input type="text" placeholder={"Message"} size={80} className="border-black border rounded-xl"/>
      </div> 
    </>
    );
}