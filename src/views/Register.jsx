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
        <div className="form-page">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <label>Name</label>
                <input type="text" id="name" onChange={handleChange} />

                <label>Email</label>
                <input type="email" id="email" onChange={handleChange} />

                <button type="submit">Register</button>
            </form>
        </div>
    );
}