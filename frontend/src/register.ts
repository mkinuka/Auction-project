import "./style.css";
import axios from "axios"


document.getElementById("login-form")?.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const name = (document.getElementById("nameInput") as HTMLInputElement).value
    const email = (document.getElementById("emailInput") as HTMLInputElement).value
    const password = (document.getElementById("passwordInput") as HTMLInputElement).value

    const response = await axios.post(
        "http://localhost:3000/users",
        {
          name: name,
          email: email,
          password: password,
        },
        {
            withCredentials: true,
        }
    );
    console.log(response)
    location.href = "../index.html"
});
