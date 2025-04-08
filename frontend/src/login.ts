import "./style.css";
import axios from "axios";

document.getElementById("logInForm")?.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const email = (document.getElementById("emailInput") as HTMLInputElement).value
    const password = (document.getElementById("passwordInput") as HTMLInputElement).value

    const response = await axios.post(
        "http://localhost:3000/login",
        {
            email: email,
            password: password,
        },
        {
            withCredentials: true,
        }
    );
    if (response.status >= 200 && response.status < 300) {
        // location.href = "/";
    }
    console.log(response.data)
});
