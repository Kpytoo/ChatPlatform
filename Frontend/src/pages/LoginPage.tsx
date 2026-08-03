import Logo from "../components/LoginPageComponents/Logo";
import LoginContainer from "../components/LoginPageComponents/LoginContainer";

export default function LoginPage() {
    return (
        <div className="flex justify-evenly items-center border-red-700 border h-screen">
            <Logo />
            <LoginContainer />
        </div>
    );
}