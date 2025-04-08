import "./style.css";

document.getElementById("login-form")?.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const email = (document.getElementById("emailInput") as HTMLInputElement).value
    const password = (document.getElementById("passwordInput") as HTMLInputElement).value

    

});
