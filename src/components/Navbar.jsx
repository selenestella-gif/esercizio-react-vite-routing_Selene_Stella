import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../context/UserContext";
import useScroll from "../hooks/useScroll";

export default function Navbar() {
    const { user } = useContext(UserContext);
    const [scrolled, scrollY] = useScroll();

    return (
        <div
            ref={scrolled}
            className={`navbar shadow-sm ${scrollY > 0 ? "bg-sky-200" : "bg-sky-100"}`}
        >
            <ul className="menu menu-horizontal text-blue-900 font-bold">
                <li>
                    <Link className="hover:text-blue-500" to="/">Home</Link>
                </li>

                {user && (
                    <li>
                        <Link className="hover:text-blue-500" to="/posts">Posts</Link>
                    </li>
                )}
            </ul>

            <ul className="menu menu-horizontal ml-auto text-blue-900 font-bold">
                <li>
                    <Link className="hover:text-blue-500" to="/login">Login</Link>
                </li>
                <li>
                    <Link className="hover:text-blue-500" to="/register">Register</Link>
                </li>
            </ul>
        </div>
    );
}

