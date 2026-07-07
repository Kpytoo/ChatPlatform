import MessageDisplay from "./ChatComponents/MessageDisplay.tsx"
import ChatForm from "./ChatComponents/ChatForm.tsx";

export default function ChatSection(){
    return(
    <>
      <div className="flex-[1_0_10rem] border-black border">
      <MessageDisplay />
      <ChatForm />
      </div>
    </>
    );
}