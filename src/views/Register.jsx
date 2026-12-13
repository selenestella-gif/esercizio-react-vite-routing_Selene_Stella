import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { UserContext } from "../context/UserContext";

export default function Register() {
    const { register } = useContext(UserContext);
    const [userName, setUserName] = useState();
    const [userEmail, setUserEmail] = useState();
    const navigate = useNavigate();

    const handleChange = (e)=>{
        if (e.target.id === "name") {
            setUserName(e.target.value);
        } else if (e.target.id === "email") {
            setUserEmail(e.target.value);
        }
    };

    const handleSubmit = (e)=>{
        e.preventDefault();
        if (userName && userEmail) {
            register({ name: userName, email: userEmail });
            navigate("/");
        }
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center p-4">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sky-500 mb-6">Register</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-full max-w-[280px]">

                <label className="text-sky-500 font-bold">Name</label>
                <input type="text" id="name" onChange={handleChange} className="input w-full" />

                <label className="text-sky-500 font-bold">Email</label>
                <input type="email" id="email" onChange={handleChange} className="input w-full" />

                <button type="submit" className="btn btn-info mt-2">Register
                </button>
            </form>
        </div>
    );
}

