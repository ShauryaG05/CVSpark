import "../auth.form.scss"

function Login() {
    async function handleLogin(e) {
        e.preventDefault()
        console.log("hey setting login")
    }

    return (
        <main className="auth-page">
            <section className="form-container" aria-label="Login">
                <h1>Login</h1>

                <div className="input-grp">
                    <form onSubmit={handleLogin}>
                        <div className="field ">
                            <label htmlFor="email" >Email</label>
                            <input
                                type="email"
                                className="bg-red-500 rounded-sm"
                                id="email"
                                name="email"
                                placeholder="Enter your Email"
                                required
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your Password"
                                required
                            />
                        </div>

                        <button type="submit" id="submit">Submit</button>
                    </form>
                </div>
            </section>
        </main>
    )
}

export default Login;