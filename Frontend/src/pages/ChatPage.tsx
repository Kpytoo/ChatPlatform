import LogoSection from '../components/ChatPageComponents/LogoSection.tsx';
import BrowserSection from '../components/ChatPageComponents/BrowserSection.tsx';
import ProfileSection from '../components/ChatPageComponents/ProfileSection.tsx';
import ChatSection from '../components/ChatPageComponents/ChatSection.tsx';
import InformationSection from '../components/ChatPageComponents/InformationSection.tsx';

export default function ChatPage() {
    return (
        <>
            <div className="flex justify-between border-red-700 border h-[10vh]">
            <LogoSection />
            <BrowserSection />
            <ProfileSection />
            </div>
            <div className="flex justify-between border-blue-700 border h-[90vh]">
            <ChatSection />
            <InformationSection />
            </div>
        </>
    );
}