import "./style.css";
import { checkLoginStatus, createProductCard, logOut, createAuctionBid, createBidsHtml, startCountdown  } from "./htmlHelpers";
import { io } from "socket.io-client";
import { AuctionBid } from "./bids";



checkLoginStatus();
logOut();

const socket = io("http://localhost:3000", {
  withCredentials: true,
});

socket.on("error", (message) => {
  alert(message);
});

let currentRoom: string | null = null;


const fetchAuctionDetails = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const auctionId = urlParams.get("auctionId");
  
    if (!auctionId) {
      alert("No auction ID provided.");
      return;
    }

currentRoom = auctionId;
console.log("Current room:", currentRoom);

    try {
      const response = await fetch(`http://localhost:3000/getOne/${auctionId}`, {
        credentials: "include",
      });
  
      if (!response.ok) {
        throw new Error("Failed to fetch auction details.");
      }
  
      const auction = await response.json();
      startCountdown(auction.endTime);

      const auctionContainer = document.getElementById("auctionContainer");
      if (auctionContainer) {
        socket.emit("joinRoom", auctionId);
        socket.on("auctionInfo", (bids: AuctionBid[]) => {
          createAuctionBid(bids)
        })


      socket.on("bidReceived", (bid: AuctionBid) => {
        console.log("New bid received:", bid);

        createBidsHtml(bid);
      })

      document.getElementById("send")?.addEventListener("click", ()=> 
      {
        const newBid = (document.getElementById("newBid") as HTMLInputElement).value;
        socket.emit("placeBid", newBid, currentRoom);
        (document.getElementById("newBid") as HTMLInputElement).value = "";
      }); 


        const auctionCard = createProductCard(auction.title, auction.startingPrice, auction.createdBy);
        auctionContainer.appendChild(auctionCard);
      }
    } 
    catch (error) {
      console.error("Error fetching auction details:", error);
      alert("Failed to load auction details. Please try again.");
    }
  };
  
  fetchAuctionDetails();