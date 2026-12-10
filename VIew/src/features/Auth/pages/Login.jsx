import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

function Login() {
    const [status_message, setStatus_message] = useState(null);  
    const { loading, handleLogin} = useAuth() 
    const navigate = useNavigate()
    async function onSubmit(e) {
        e.preventDefault();
        setStatus_message(null);
        
        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            await handleLogin({email, password})
            navigate("/")
        } catch (error) {
            setStatus_message({
                type: "error",
                text: error.response?.data?.message || "Invalid credentials. Please try again."
            });
        }
    }

    if(loading){
        return(
            <>
                <h1>Loading...</h1>
            </>
        )
    }

    return (
        <div className="min-h-screen bg-[#000000] text-[#ffffff] flex flex-col font-['Inter',-apple-system,BlinkMacSystemFont,'Segoe_UI',Roboto,sans-serif] antialiased">
            <header className="h-16 w-full bg-[#000000] border-b border-[#3c3c3c] sticky top-0 z-20">
                <div className="max-w-[1440px] h-full mx-auto px-4 md:px-6 flex items-center justify-between">
                    <Link
                        to="/auth/login"
                        className="inline-flex items-center gap-3 text-[#ffffff] no-underline"
                        aria-label="CVSpark"
                    >
                        <span className="inline-flex gap-[2px] h-[18px] -skew-x-[18deg]" aria-hidden="true">
                            <span className="w-[5px] h-full bg-[#0066b1] block" />
                            <span className="w-[5px] h-full bg-[#1c69d4] block" />
                            <span className="w-[5px] h-full bg-[#e22718] block" />
                        </span>
                        <span className="text-[16px] font-bold tracking-[1.5px] uppercase leading-none">
                            CVSPARK M
                        </span>
                    </Link>

                    <nav className="flex items-center gap-6" aria-label="Authentication Navigation">
                        <Link
                            to="/auth/register"
                            className="text-[14px] font-normal leading-[1.4] tracking-[0.5px] text-[#bbbbbb] hover:text-[#ffffff] no-underline transition-colors duration-150"
                        >
                            Register
                        </Link>
                        <Link
                            to="/auth/login"
                            className="text-[14px] font-normal leading-[1.4] tracking-[0.5px] text-[#ffffff] no-underline transition-colors duration-150"
                        >
                            Login
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-6 pt-8 md:pt-10 lg:pt-16 pb-10 md:pb-16 lg:pb-24 grid grid-cols-12 gap-x-6 gap-y-10 items-start">
                <section
                    className="col-span-12 lg:col-span-6 flex flex-col gap-6 pt-3"
                    aria-labelledby="login-hero-title"
                >
                    <div className="grid grid-cols-3 h-1 w-36" aria-hidden="true">
                        <span className="bg-[#0066b1]" />
                        <span className="bg-[#1c69d4]" />
                        <span className="bg-[#e22718]" />
                    </div>

                    <p className="text-[14px] font-bold leading-[1.3] tracking-[1.5px] uppercase text-[#e6e6e6] m-0">
                        Account Access // Cockpit Entry
                    </p>

                    <h1
                        id="login-hero-title"
                        className="text-[36px] md:text-[44px] lg:text-[56px] font-bold leading-[1.05] tracking-[-0.5px] uppercase text-[#ffffff] m-0"
                    >
                        PRECISION ACCESS. ZERO FRICTION.
                    </h1>

                    <p className="text-[18px] font-light leading-[1.5] text-[#bbbbbb] max-w-[520px] m-0">
                        Sign in to your CVSpark workspace to resume tailored resume calibrations, role targeting, and performance telemetry.
                    </p>

                    <div
                        className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#3c3c3c] mt-4"
                        aria-label="Session Specifications"
                    >
                        <div className="bg-[#0d0d0d] p-6 border-r border-b border-[#3c3c3c] rounded-none flex flex-col gap-2">
                            <span className="text-[32px] font-bold leading-[1.15] tracking-[-0.5px] uppercase text-[#ffffff]">
                                24H
                            </span>
                            <span className="text-[12px] font-bold leading-[1.3] tracking-[1.5px] uppercase text-[#7e7e7e]">
                                Session Window
                            </span>
                        </div>

                        <div className="bg-[#0d0d0d] p-6 border-r border-b border-[#3c3c3c] rounded-none flex flex-col gap-2">
                            <span className="text-[32px] font-bold leading-[1.15] tracking-[-0.5px] uppercase text-[#ffffff]">
                                JWT
                            </span>
                            <span className="text-[12px] font-bold leading-[1.3] tracking-[1.5px] uppercase text-[#7e7e7e]">
                                Cookie Verified
                            </span>
                        </div>

                        <div className="bg-[#0d0d0d] p-6 border-r border-b border-[#3c3c3c] rounded-none flex flex-col gap-2">
                            <span className="text-[32px] font-bold leading-[1.15] tracking-[-0.5px] uppercase text-[#ffffff]">
                                01
                            </span>
                            <span className="text-[12px] font-bold leading-[1.3] tracking-[1.5px] uppercase text-[#7e7e7e]">
                                Unified Workspace
                            </span>
                        </div>
                    </div>
                </section>

                <section
                    className="col-span-12 lg:col-span-6 bg-[#0d0d0d] border border-[#3c3c3c] rounded-none p-6 md:p-10 flex flex-col gap-6"
                    aria-label="Login"
                >
                    <div className="grid grid-cols-3 h-1 w-full" aria-hidden="true">
                        <span className="bg-[#0066b1]" />
                        <span className="bg-[#1c69d4]" />
                        <span className="bg-[#e22718]" />
                    </div>

                    <div className="flex flex-col gap-2 pb-6 border-b border-[#3c3c3c]">
                        <h2 className="text-[24px] font-bold leading-[1.3] tracking-[-0.25px] uppercase text-[#ffffff] m-0">
                            Sign In
                        </h2>
                        <p className="text-[14px] font-light leading-[1.5] text-[#bbbbbb] m-0">
                            Enter your registered email and password to continue.
                        </p>
                    </div>

                    <form className="flex flex-col gap-4" onSubmit={onSubmit}>
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="email"
                                className="text-[12px] font-bold leading-[1.3] tracking-[1.5px] uppercase text-[#e6e6e6]"
                            >
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="name@domain.com"
                                required
                                className="w-full h-12 px-4 py-3 bg-[#1a1a1a] text-[#ffffff] placeholder:text-[#7e7e7e] placeholder:font-light border border-[#3c3c3c] rounded-none text-[16px] font-light leading-[1.5] outline-none focus:border-[#ffffff] focus:bg-[#262626] transition-colors duration-150"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="password"
                                className="text-[12px] font-bold leading-[1.3] tracking-[1.5px] uppercase text-[#e6e6e6]"
                            >
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                required
                                className="w-full h-12 px-4 py-3 bg-[#1a1a1a] text-[#ffffff] placeholder:text-[#7e7e7e] placeholder:font-light border border-[#3c3c3c] rounded-none text-[16px] font-light leading-[1.5] outline-none focus:border-[#ffffff] focus:bg-[#262626] transition-colors duration-150"
                            />
                        </div>

                        {status_message && (
                            <div
                                role="status"
                                className={`px-4 py-3 bg-[#000000] border border-[#3c3c3c] border-l-4 rounded-none text-[14px] font-light leading-[1.5] text-[#e6e6e6] ${
                                    status_message.type === "error"
                                        ? "border-l-[#e22718]"
                                        : "border-l-[#0fa336]"
                                }`}
                            >
                                {status_message.text}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 px-8 py-4 mt-2 bg-[#000000] text-[#ffffff] border border-[#ffffff] rounded-none text-[14px] font-bold leading-none tracking-[1.5px] uppercase cursor-pointer inline-flex items-center justify-center hover:bg-[#ffffff] hover:text-[#000000] transition-colors duration-150 disabled:opacity-55 disabled:cursor-not-allowed"
                        >
                            {loading ? "VERIFYING..." : "SIGN IN"}
                        </button>
                    </form>

                    <div className="pt-4 border-t border-[#3c3c3c] flex items-center justify-between flex-wrap gap-3">
                        <span className="text-[14px] font-light leading-[1.5] text-[#bbbbbb]">
                            Need a CVSpark account?
                        </span>
                        <Link
                            to="/auth/register"
                            className="text-[14px] font-bold leading-[1.3] tracking-[1.5px] uppercase text-[#ffffff] hover:text-[#bbbbbb] no-underline inline-flex items-center min-h-[44px] transition-colors duration-150"
                        >
                            Register →
                        </Link>
                    </div>
                </section>
            </main>

            <footer className="bg-[#000000] border-t border-[#3c3c3c] px-4 md:px-6 py-6">
                <div className="max-w-[1440px] mx-auto flex items-center justify-between flex-wrap gap-4">
                    <p className="text-[12px] font-normal leading-[1.4] tracking-[0.5px] text-[#7e7e7e] m-0">
                        CVSPARK // ENGINEERED ACCOUNT ACCESS
                    </p>
                    <p className="text-[12px] font-normal leading-[1.4] tracking-[0.5px] text-[#7e7e7e] m-0">
                        ALL RIGHTS RESERVED
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default Login;
