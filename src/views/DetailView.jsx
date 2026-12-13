import { useLoaderData } from "react-router"

export default function DetailView() {
    const [post, comments] = useLoaderData()

    return (
        <div className="min-h-screen p-4 sm:p-6 md:p-8">

            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sky-500 mb-6">Detail View</h1>

            <h2 className="text-xl sm:text-2xl font-serif font-bold text-sky-500 mb-3">Title: {post.title}</h2>

            <h3 className="text-base sm:text-lg text-sky-100 mb-6">
                Body: {post.body}
            </h3>

            <h4 className="text-xl font-serif font-bold text-sky-500 mb-4">
                Comments:
            </h4>

            <ul className="list-disc pl-6 space-y-3 text-sky-100">
                {comments.map((comment) => {
                    return (
                        <li key={comment.id}>
                            {comment.body} - {comment.email}
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
