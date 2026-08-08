import Logo from "../components/LoginSignupPageComponents/Logo";
import LoginContainer from "../components/LoginSignupPageComponents/LoginContainer";

export default function LoginPage() {
    return (
        <div className="flex justify-center items-center gap-40 border-red-700 border h-screen">
            <Logo />
            <h1 className="flex-[0_0_auto] self-start mt-30 text-4xl">Welcome Back!</h1>
            <LoginContainer />
        </div>
    );
}