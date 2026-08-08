import Logo from "../components/LoginSignupPageComponents/Logo";
import SignupContainer from "../components/LoginSignupPageComponents/SignupContainer";

export default function SignupPage() {
    return (
        <div className="flex justify-center items-center gap-40 border-red-700 border h-screen">
            <Logo />
            <h1 className="flex-[0_0_auto] self-start mt-30 text-4xl">Welcome Aboard!</h1>
            <SignupContainer />
        </div>
    );
}