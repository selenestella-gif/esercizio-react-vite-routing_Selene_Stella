import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../context/UserContext";
import useScroll from "../hooks/useScroll";

export default function Navbar() {
    const { user } = useContext(UserContext);
    const [scrolled, scrollY] = useScroll();

    return (
        <nav
    id="custom_navbar"
    ref={scrolled}
    className={scrollY > 0 ? 'dark_navbar' : 'light_navbar'}>
            <ul id="nav_list">
                <li className="nav_item">
                    <Link className="nav_link" to={'/'}>Home</Link>
                </li>

                {user && (
                    <li className="nav_item">
                        <Link className="nav_link" to={'/posts'}>Posts</Link>
                    </li>
                )}

                <li className="nav_item">
                    <Link className="nav_link" to={'/login'}>Login</Link>
                </li>
                <li className="nav_item">
                    <Link className="nav_link" to={'/register'}>Register</Link>
                </li>
            </ul>
        </nav>
    )
}