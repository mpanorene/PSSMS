import axios from "axios";
import { useState } from "react";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = () => {

        axios.post(
            "http://localhost:5000/login",
            {
                username,
                password
            }
        )

        .then((res) => {

            alert(res.data.message);

            if(res.data.message == "Login Success"){

                sessionStorage.setItem(
                    "user",
                    username
                );

                window.location.href = "/";
            }

        })

        .catch((err) => {
            console.log(err);
        });

    };

    return (

        <div className="flex justify-center items-center h-screen">

            <div className="border p-10 rounded w-[400px]">

                <h1 className="text-3xl font-bold mb-5">
                    Login
                </h1>

                <input
                    type="text"
                    placeholder="Username"
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }
                    className="border p-2 w-full mb-4"
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    className="border p-2 w-full mb-4"
                />

                <button
                    onClick={login}
                    className="bg-black text-white p-2 w-full rounded"
                >
                    Login
                </button>

            </div>

        </div>

    );
}

export default Login;