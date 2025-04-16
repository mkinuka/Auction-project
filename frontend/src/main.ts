import { checkLoginStatus, logOut } from "./htmlHelpers";
import "./style.css";
import { io } from "socket.io-client";

checkLoginStatus();
logOut();

// const socket = io("http://localhost:3000");

// const cookies = document.cookie.split("; ");
// const loginCookie = cookies.find((cookie) => cookie.startsWith("login="));


// socket.on("roomList", (rooms) => {
//   console.log("Available rooms:", rooms.name);
// });

const fetchAuctions = async () => {
  const response = await fetch("http://localhost:3000/auctions", {
    credentials: "include", 
  });
  const auctions = await response.json();

  const auctionList = document.getElementById("auctionList");
  if (auctionList) {
    auctions.forEach((auction: any) => {
      const newAuctionItem = document.createElement("li");
      newAuctionItem.className = "auction-item";
      const auctionButton = document.createElement("button");
      auctionButton.className = "auction-button";
   
      auctionButton.innerHTML = "Join Auction";
      auctionButton.id = `auctionButton-${auction.auctionId}`;

      auctionButton.addEventListener("click", () => {
        const isLoggedIn = document.cookie.includes("login");
        if (!isLoggedIn) {
          alert("Du måste vara inloggad för att delta i auktionen.");
        } else {
          console.log("Joining auction:", auction.auctionId);
          window.location.href = `/auction.html?auctionId=${auction.auctionId}`;
        }
      });

      newAuctionItem.innerHTML = `
      <div class="itemContainer">
      <h3 class="itemHeader4">${auction.title}</h3>
      
      <h4 class="itemHeader3">Starting Price:</h4> 
      <p class="auctionPriceParagraph">${auction.startingPrice} SEK</p> 
      </div>`;

      newAuctionItem.appendChild(auctionButton);
      auctionList.appendChild(newAuctionItem);
    });
  }
};
fetchAuctions();
