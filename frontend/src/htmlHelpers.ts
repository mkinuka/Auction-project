import { AuctionBid } from "./bids";




export const createAuctionBid =  (bids: AuctionBid[]) => {
  console.log("Bids received for rendering:", bids);

    const bidsContainer = document.getElementById("bidsContainer")
  if(bidsContainer) {
    bidsContainer.innerHTML = "";
  }

  bids.forEach((bid) => { 
    createBidsHtml(bid)
  })
}

export const createBidsHtml = (bid: AuctionBid) => {
  const bidsContainer = document.getElementById("bidsContainer")

  if(bidsContainer) {
    const bidElement = document.createElement("div");
    bidElement.className = "bid-item";
    const author = document.createElement("p");
    const time = document.createElement("time");
    const theBid = document.createElement("p");

    author.innerHTML = `<strong>${bid.user}</strong> har lagt ett bud.`;
    time.innerHTML = new Date(bid.time instanceof String ? bid.time.toString() : bid.time).toLocaleString();
    theBid.innerHTML = `${bid.amount.toString()} SEK`;

    bidElement.appendChild(author);
    bidElement.appendChild(time);
    bidElement.appendChild(theBid);

    if(bidsContainer)
      bidsContainer.appendChild(bidElement)
  }
}





export const createProductCard = (title: string, startingPrice: number, createdBy: string) => {
    const card = document.createElement("div");
    card.className = "product-card";
  
    const titleElement = document.createElement("h2");
    titleElement.textContent = title;
  
    const priceElement = document.createElement("p");
    priceElement.textContent = `Utropspris: ${startingPrice} SEK`;
  
    const createdByElement = document.createElement("p");
    createdByElement.innerHTML = `Skapad av: <strong>${createdBy}</strong>`;
  
    card.appendChild(titleElement);
    card.appendChild(priceElement);
    card.appendChild(createdByElement);
  
    return card;
  };



  export const checkLoginStatus = () => {
    const isLoggedIn = document.cookie.includes("login");
  
    const logInBtn = document.getElementById("logInBtn") as HTMLButtonElement;
    const createUserBtn = document.getElementById("createUserBtn") as HTMLButtonElement;
    const logOutButton = document.getElementById("logOutBtn") as HTMLButtonElement;
    const createAuctionBtn = document.getElementById("createAuctionBtn") as HTMLButtonElement;
  
    if(isLoggedIn)  {
      logInBtn.style.display = "none";
      createUserBtn.style.display = "none";
      logOutButton.style.display = "block";
      createAuctionBtn.style.display = "block";
    }
    else {
      logInBtn.style.display = "block";
      createUserBtn.style.display = "block";
      logOutButton.style.display = "none";
      createAuctionBtn.style.display = "none";
    }
  };
  
  export const logOut = () => {
    const logOutButton = document.getElementById("logOutBtn") as HTMLButtonElement;
    logOutButton.addEventListener("click", async () => {
      document.cookie = "login=; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
      location.href = "/";
    });
  };


  export function startCountdown(endTimeString: string) {
    const countdownEl = document.getElementById("countdown");
    if (!countdownEl) return;
  
    const endTime = new Date(endTimeString).getTime();
  
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = endTime - now;
  
      if (distance <= 0) {
        countdownEl.textContent = "Auktionen är avslutad";
        clearInterval(timer);
        return;
      }
  
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  
      countdownEl.innerHTML = `<h2>Tid kvar: ${hours}h ${minutes}m ${seconds}s</h2>`;
    };
  
    updateCountdown(); // Kör direkt
    const timer = setInterval(updateCountdown, 1000); // Uppdatera varje sekund
  }