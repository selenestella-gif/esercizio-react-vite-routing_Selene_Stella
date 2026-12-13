export default function Login() {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center p-4">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-sky-500 mb-6">Login</h1>

            <form className="flex flex-col gap-3 w-full max-w-[280px]">

                <label className="text-sky-500 font-bold">Email</label>
                <input type="email" className="input w-full" />

                <label className="text-sky-500 font-bold">Password</label>
                <input type="password" className="input w-full" />

                <button type="submit" className="btn btn-info mt-2">Login</button>
            </form>
        </div>
    )
}
