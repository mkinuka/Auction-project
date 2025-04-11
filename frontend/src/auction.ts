import "./style.css";
import { checkLoginStatus, createProductCard, logOut } from "./htmlHelpers";

checkLoginStatus();
logOut();
const fetchAuctionDetails = async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const auctionId = urlParams.get("auctionId");
  
    if (!auctionId) {
      alert("No auction ID provided.");
      return;
    }
  
    try {
      const response = await fetch(`http://localhost:3000/getOne/${auctionId}`, {
        credentials: "include",
      });
  
      if (!response.ok) {
        throw new Error("Failed to fetch auction details.");
      }
  
      const auction = await response.json();
  

      const auctionContainer = document.getElementById("auctionContainer");
      if (auctionContainer) {
        const auctionCard = createProductCard(auction.title, auction.startingPrice, auction.createdBy);
        auctionContainer.appendChild(auctionCard);
      }
    } catch (error) {
      console.error("Error fetching auction details:", error);
      alert("Failed to load auction details. Please try again.");
    }
  };
  
  fetchAuctionDetails();