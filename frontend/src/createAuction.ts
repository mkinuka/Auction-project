import "./style.css";
import { checkLoginStatus, logOut } from "./htmlHelpers";
import axios from "axios";
checkLoginStatus();
logOut();



document.getElementById("createAuctionForm")?.addEventListener("submit", async (e) =>{
    e.preventDefault();
    const titleInput = (document.getElementById("titleInput") as HTMLInputElement).value
    const startPriceInput = (document.getElementById("startPriceInput") as HTMLInputElement).value

    const response = await axios.post(
        "http://localhost:3000/newAuction",
        {
            title: titleInput,
            startingPrice: startPriceInput,
        },
        {
            withCredentials: true,
        }
    );
    if (response.status >= 200 && response.status < 300) {
        location.href = "/";
    }
    console.log(response.data)
});
