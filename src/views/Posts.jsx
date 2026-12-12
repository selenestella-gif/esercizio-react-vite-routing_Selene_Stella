
import { Link, useLoaderData } from "react-router"
import { useState } from "react";
import useFetch from "../hooks/useFetch";

export default function Posts() {
    const posts = useLoaderData()

    const [url, setUrl] = useState();
    const data = useFetch(url, url);

    return (
        <div className="posts-page">
            <h1>Posts page</h1>
            <h2>List:</h2>
            <ul>
                {posts.map((post)=>{
                    return (
                        <li key={post.id}>
                            {post.title} : <Link to={`/posts/${post.id}`}>Detail</Link>
                        </li>
                    )
                })}
            </ul>

            {/* Ho usatouseFetch per recuperare dati da un'API e mostrarli nella pagina.
            Ho scelto di inserire questa dimostrazione (non ero sicura se era effettivamente richiesta)in Posts.jsx invece che in App.jsx, perché App.jsx gestisce già il Routing e il Context dell'utente e non volevo modificare il funzionamento del progetto precedente. */}

            <h1>Titles</h1>
            <button onClick={()=>setUrl('https://jsonplaceholder.typicode.com/posts')}>Posts</button>
            <button onClick={()=>setUrl('https://jsonplaceholder.typicode.com/users')}>Users</button>
            <ul>
                {data && data.map((element)=> <li key={element.id}>{element.title || element.name}</li>)}
            </ul>
        </div>
    )
}
