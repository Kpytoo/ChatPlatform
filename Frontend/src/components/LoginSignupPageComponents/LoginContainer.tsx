import { Link } from "react-router";

export default function LoginContainer() {
    async function handleSubmit(event:React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();
    }
    
    return (
        <div className="flex-[0_0_auto] flex flex-col">
            <h1 className="self-center">Log In</h1>
            <form className="flex flex-col justify-evenly border size-85" onSubmit={handleSubmit}>
                <label className="flex flex-col">Email
                <input type="email" className="border"/></label>
                <label className="flex flex-col">Password
                <input type="password" className="border"/></label>
                <button className="border">Submit</button>
            </form>
            <p>New here?</p>
            <Link to="/signup" className="text-blue-600 underline">
            Sign Up
            </Link>
        </div>
    );
}