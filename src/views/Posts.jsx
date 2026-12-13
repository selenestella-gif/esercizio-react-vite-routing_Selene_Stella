import { Link, useLoaderData } from "react-router"
import { useState } from "react";
import useFetch from "../hooks/useFetch";

export default function Posts() {
    const posts = useLoaderData()
    const [url, setUrl] = useState();
    const data = useFetch(url, url);

    return (
        <div className="min-h-screen p-4 sm:p-6 md:p-8 text-sky-100">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sky-500 mb-6">Posts Page</h1>
            <h2 className="text-xl sm:text-2xl font-serif font-semibold text-sky-500 mb-4">List:</h2>

            <ul className="list-disc pl-6 space-y-3">
                {posts.map((post) => {
                    return (
                        <li key={post.id}>
                            {post.title} : <Link className="text-sky-800 underline hover:text-sky-500" to={`/posts/${post.id}`}>Detail</Link>
                        </li>
                    )
                })}
            </ul>

            {/* Ho usato useFetch per recuperare dati da un'API e mostrarli nella pagina.
            Ho scelto di inserire questa dimostrazione in Posts.jsx invece che in App.jsx, perché App.jsx gestisce già il Routing e il Context dell'utente e non volevo modificare il funzionamento del progetto precedente. */}

            <h2 className="text-xl sm:text-2xl font-semibold text-sky-500 mt-10 mb-4">Titles</h2>

            <div className="flex flex-wrap gap-3 mb-4">
                <button className="btn btn-info" onClick={() => setUrl('https://jsonplaceholder.typicode.com/posts')}>Posts</button>

                <button className="btn btn-info" onClick={() => setUrl('https://jsonplaceholder.typicode.com/users')}>Users</button>
            </div>

            <ul className="list-disc pl-6 space-y-2">
                {data && data.map((element) => <li key={element.id}>{element.title || element.name}</li>)}
            </ul>

        </div>
    )
}


