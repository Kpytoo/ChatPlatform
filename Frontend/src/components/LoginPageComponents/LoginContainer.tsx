import { Link } from "react-router";

export default function LoginContainer() {
    return (
        <div className="border p-5">
            <h1>Login</h1>
            <div className="border p-20">
                <p>Email</p>
                <p>Password</p>
                <button>Submit</button>
            </div>
            <p>New here?</p>
            <Link to="/signup" className="text-blue-600 underline">
            Sign up
            </Link>

        </div>
    );
}