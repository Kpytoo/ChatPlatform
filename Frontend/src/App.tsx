import LogoSection from './components/LogoSection.tsx'
import BrowserSection from './components/BrowserSection.tsx'
import ProfileSection from './components/ProfileSection.tsx'
import ChatSection from './components/ChatSection.tsx'
import InformationSection from './components/InformationSection.tsx';
export default function App() {
  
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
