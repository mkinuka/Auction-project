import "./style.css";
import axios from "axios";


document.getElementById("login-form")?.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const email = (document.getElementById("emailInput") as HTMLInputElement).value
    const password = (document.getElementById("passwordInput") as HTMLInputElement).value

try {
    const response = await axios.post(
      "http://localhost:3000/login",
      { email, password },
      { withCredentials: true }
    );

    if (response.status >= 200 && response.status < 300) {
      location.href = "/";
    }

    console.log(response.data);
  } catch (error: any) {
    // Axios puts the response inside error.response
    if (error.response && error.response.status >= 400 && error.response.status <= 500) {
      alert("Wrong email or password");
    } else {
      alert("Something went wrong, please try again later");
      console.error("Unexpected error:", error);
    }
  }
});
