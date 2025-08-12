'use client'
import Head from "next/head"
import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useRouter } from "next/router";

const Login = () => {
    const [role, setRole] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [login, setLogin] = useState(false);
    const router = useRouter();
    const handleSignUp = async () => {
        console.log(role);
        const res = await axios.post('/api/user/register', {
            role,
            name,
            email,
            password,
        });
        if (res?.data) {
            Cookies.set('user', res.data.token, { expires: 7 });
            alert(res.data.msg);
            router.back();
        }
    }
    const handleToggle = () => {
        setLogin(!login);
    }
    const handleLogin = async () => {
        const res = await axios.post('/api/user/login', {
            email,
            password,
        });
        if (res?.data) {
            Cookies.set('user', res.data.token, { expires: 7 });
            alert(res.data.msg);
            const payload = JSON.parse(atob(res.data.token.split(".")[1]));
            if(payload.role === "houseowner"){
                router.push("/dashboard/ownerDashboard");
            }else{
                router.push("/dashboard/userDashboard");
            }
        }

    }

    return (
        <div>
            <Head>
                <title>Renter - Login</title>
            </Head>
            <div className="flex h-screen justify-center items-center relative bg-[url('/background.jpg')] bg-cover opacity-90">
                <div className="absolute top-10 px-20 flex w-full text-white">
                    <h2 className="text-5xl font-bold mr-5">RENTER</h2>
                    <p className="font-bold text-2xl items-center">Homes across 800 cities in India</p>
                </div>
                <div className="flex justify-center items-center w-9/12">
                    <div className="text-white">
                        <p className="fond-bold text-5xl text-justify">There's a smarter way to take rooms on rent</p>
                        <p className="text-2xl mt-5 text-justify">Signup with your phone number and get exclusive access to discounts and savings on Renter rooms and with our many travel partners.</p>
                    </div>
                    <div className=" ml-20  pb-40 w-9/10 border bg-slate-50">
                        <p className="h-10 px-10 flex items-centerbg-gradient-to-r from-red-300 to bg-red-600 text-lg font-bold text-white">Sign-up & Get 500 renter money</p>
                        <div className="px-10 w-96">
                            <h3 className="text-4xl font-bold my-5">Login / Signup</h3>
                            <p className="fond-bold text-lg mb-1">Please Enter your mobile number to continue</p>
                            {
                                login ? (" ") : (
                                    <>

                               <select name="role" id="role" 
                               className="outline-none my-3 border border-black px-3 py-1 w-96 h-10"
                               onChange={(e)=>setRole(e.target.value)}>
                                <option value="select your role" disabled>select your role</option>
                                <option disabled></option>
                                <option value="renter">Renter</option>
                                <option value="houseowner">House Owner</option>
                                
                               </select>
                                
                                <input type="text" 
                         placeholder="Enter your name"
                        className="outline-none my-3 border border-black px-3 py-1 w-96 h-10" 
                        onChange={(e)=>setName(e.target.value)}
                        />
                        </>
                                )
                            }
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="outline-none my-3 border border-black px-3 py-1 w-96 h-10"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <input
                                type="password"
                                placeholder="Enter your password"
                                className="outline-none my-3 border border-black px-3 py-1 w-96 h-10"
                                onChange={(e) => setPassword(e.target.value)}
                            />


                            <button
                                type="submit"
                                className="w-96 h-14 text-lg font-bold bg-red-500 hover:cursor-pointer hover:bg-red-600 text-white my-5 rounded-lg"
                                onClick={login ? handleLogin : handleSignUp}
                            >
                                {
                                    login ? "Login" : "Sign Up"
                                }

                            </button>
                            <p className="my-1 text-xl">
                                <span>{
                                    login ? "Click signup to register" : "Already have an account ?"

                                }</span>
                                <span
                                    className="ml-1 border-b-2 border-red-500 text-red-600 pd-1 hover:cursor-pointer"
                                    onClick={handleToggle}
                                >
                                    {
                                        login ? "Sign Up" : "Login"
                                    }
                                </span>
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
