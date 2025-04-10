import "./style.css";
import { io } from "socket.io-client";


const socket = io("http://localhost:3000");

socket.on("roomList", (rooms) => {
  console.log("Available rooms:", rooms);
});

const fetchAuctions = async () => {
  const response = await fetch("http://localhost:3000/auctions", {
    credentials: "include", 
  });
  const auctions = await response.json();

  const auctionList = document.getElementById("auctionList");
  if (auctionList) {
    auctions.forEach((auction: any) => {
      const newAuctionItem = document.createElement("li");
      const auctionButton = document.createElement("button");

   
      auctionButton.innerHTML = "Join Auction";
      auctionButton.id = `auctionButton-${auction.auctionId}`;

      auctionButton.addEventListener("click", () => {
        const isLoggedIn = document.cookie.includes("login");
        if (!isLoggedIn) {
          alert("You need to log in to view this auction and make a bid.");
        } else {
          console.log("Joining auction:", auction.auctionId);
          socket.emit("joinRoom", auction.auctionId);
          window.location.href = `/auction.html?auctionId=${auction.auctionId}`;
        }
      });

      newAuctionItem.innerHTML = `Auction: ${auction.title}, Starting Price: ${auction.startingPrice}`;
      newAuctionItem.appendChild(auctionButton);
      auctionList.appendChild(newAuctionItem);
    });
  }
};

fetchAuctions();