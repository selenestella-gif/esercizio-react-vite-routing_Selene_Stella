export default function Register() {
    return (
        <div className="form-page">
            <h1>Register</h1>
            <form>
                <label>Name</label>
                <input type="text" />

                <label>Email</label>
                <input type="email" />

                <label>Password</label>
                <input type="password" />

                <button type="submit">Register</button>
            </form>
        </div>
    )
}