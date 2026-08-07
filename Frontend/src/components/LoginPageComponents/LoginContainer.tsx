import { Link } from "react-router";

export default function LoginContainer() {
    return (
        <div className="flex-[0_0_auto] flex flex-col">
            <h1 className="self-center">Login</h1>
            <form className="flex flex-col justify-evenly border size-85">
                <label>Email</label>
                <input type="email" className="border"/>
                <label>Password</label>
                <input type="password" className="border"/>
                <button>Submit</button>
            </form>
            <p>New here?</p>
            <Link to="/signup" className="text-blue-600 underline">
            Sign up
            </Link>
        </div>
    );
}