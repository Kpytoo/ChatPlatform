import { Link } from "react-router";
import { useState } from "react";

export default function SignupContainer() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    async function handleSubmit(event:React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        alert(`Email: ${email}\nPassword: ${password}\nConfirm Password: ${confirmPassword}`);
        
        if(password !== confirmPassword){
            alert("Passwords do not match!");
            return;
        }
        try{
            //To send the data to the backend for signup...
            const response = await fetch("http://localhost:3000/signup", {
                method: "POST",
                body: JSON.stringify({ email, password })
            });
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            const data = await response.text();
            alert(data);
        }catch(error) {
        console.error("There was a problem with the fetch operation:", error);
        }
    }

    return (
        <div className="flex-[0_0_auto] flex flex-col">
            <h1 className="self-center">Sign Up</h1>
            <form action="http://localhost:3000/signup" method="POST" className="flex flex-col justify-evenly border size-85" onSubmit={handleSubmit}>
                <label className="flex flex-col">Email
                <input type="email" title="Please enter your email address." name="email" value={email} onChange={(e) => {setEmail(e.target.value)}} className="border" required/></label>
                <label className="flex flex-col">Password
                <input type="password" title="Please enter your password." name="password" value={password} onChange={(e) => {setPassword(e.target.value)}} className="border" required/></label>
                <label className="flex flex-col">Confirm Password
                <input type="password" title="Please confirm your password." name="confirmPassword" value={confirmPassword} onChange={(e) => {setConfirmPassword(e.target.value)}} className="border" required/></label>
                <button className="border">Submit</button>
            </form>
            <p>Already have an account?</p>
            <Link to="/login" className="text-blue-600 underline">
            Log In
            </Link>
        </div>
    );
}