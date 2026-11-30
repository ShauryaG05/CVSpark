import "../auth.form.scss"
function Login() {

    async function handleLogin(e){
        e.preventDefault()
        console.log("hey setting login")
    }
    return (
        <>
            <div className="form-container ">
                <h1>Login</h1>

                <div className="input-grp">

                    <form onSubmit={handleLogin}>
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="Enter your Email" ></input>
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="email" placeholder="Enter your Password" ></input>
                        <button type="submit" id="submit" className="">Submit</button>

                    </form>

                </div>

            </div>

        </>
    )
}

export default Login;