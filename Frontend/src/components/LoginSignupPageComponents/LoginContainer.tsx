import { Link } from "react-router";

export default function LoginContainer() {
    return (
        <div className="flex-[0_0_auto] flex flex-col">
            <h1 className="self-center">Log In</h1>
            <form className="flex flex-col justify-evenly border size-85">
                <label className="flex flex-col">Email
                <input type="email" className="border"/></label>
                <label className="flex flex-col">Password
                <input type="password" className="border"/></label>
                <button>Submit</button>
            </form>
            <p>New here?</p>
            <Link to="/signup" className="text-blue-600 underline">
            Sign Up
            </Link>
        </div>
    );
}