import { Link } from "react-router";

export default function SignupContainer() {
    return (
        <div className="flex-[0_0_auto] flex flex-col">
            <h1 className="self-center">Sign Up</h1>
            <form className="flex flex-col justify-evenly border size-85">
                <label className="flex flex-col">Email
                <input type="email" className="border"/></label>
                <label className="flex flex-col">Password
                <input type="password" className="border"/></label>
                <label className="flex flex-col">Confirm Password
                <input type="password" className="border"/></label>
                <button className="border">Submit</button>
            </form>
            <p>Already have an account?</p>
            <Link to="/login" className="text-blue-600 underline">
            Log In
            </Link>
        </div>
    );
}