import { Link } from "react-router";
import { useState } from "react";

export default function LoginContainer() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(event:React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();
    }
    
    return (
        <div className="flex-[0_0_auto] flex flex-col">
            <h1 className="self-center">Log In</h1>
            <form className="flex flex-col justify-evenly border size-85" onSubmit={handleSubmit}>
                <label className="flex flex-col">Email
                <input type="email" value={email} onChange={(e) => {setEmail(e.target.value);}} className="border" required/>
                </label>
                <label className="flex flex-col">Password
                <input type="password" value={password} onChange={(e) => {setPassword(e.target.value);}} className="border" required/>
                </label>
                <button className="border">Submit</button>
            </form>
            <p>New here?</p>
            <Link to="/signup" className="text-blue-600 underline">
            Sign Up
            </Link>
        </div>
    );
}