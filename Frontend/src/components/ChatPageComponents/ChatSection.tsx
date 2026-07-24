import MessageDisplay from "./ChatComponents/MessageDisplay.tsx";
import ChatTextBox from "./ChatComponents/ChatTextBox.tsx";

export default function ChatSection(){
    return(
    <>
      <div className="flex-[1_0_10rem] border-black border flex flex-col">
      <MessageDisplay />
      <ChatTextBox />
      </div>
    </>
    );
}