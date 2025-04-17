import { checkLoginStatus, logOut } from "./htmlHelpers";
import "./style.css";
import { io } from "socket.io-client";

checkLoginStatus();
logOut();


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
      const endTimeInHours = document.createElement("p");
      endTimeInHours.className = "end-time";

      const timeLeftMs = new Date(auction.endTime).getTime() - new Date().getTime();
      const timeLeftHours = Math.floor(timeLeftMs / 3600000);
      const endDate = new Date(auction.endTime);
      const formattedDate = `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, "0")}-${String(endDate.getDate()).padStart(2, "0")} ${String(endDate.getHours()).padStart(2, "0")}:${String(endDate.getMinutes()).padStart(2, "0")}`;
      endTimeInHours.innerHTML = timeLeftHours + " Timmar kvar";

      if(timeLeftMs < 0){
      const response =  fetch(`http://localhost:3000/delete/${auction.auctionId}`, {
        method: "DELETE", 
      });
      console.log(response)
    }
      else {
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
      <div id="itemContainer">
      <h3 class="itemHeader4">${auction.title}</h3>
      <h4 class="itemHeader3">Starting Price:</h4> 
      <p class="auctionPriceParagraph">${auction.startingPrice} SEK</p>
      <p class="time">Auktionen avslutas: ${formattedDate} </p>
      </div>`;
      newAuctionItem.appendChild(endTimeInHours);
      newAuctionItem.appendChild(auctionButton);
      auctionList.appendChild(newAuctionItem);
    }
    });
  }
};
fetchAuctions();
