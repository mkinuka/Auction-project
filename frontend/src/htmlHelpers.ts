// tids rammar för olika auktioner.
const countdown1hr = Date.now() + 1000 * 60 * 60; // countdown 1 hour
const countdown8hr = Date.now() + 1000 * 60 * 60 * 8; // countdown 8 hours
const countdown24hr = Date.now() + 1000 * 60 * 60 * 24; // countdown 1 day


// first timer, runs at a timer of 1 hour
export const createProductCard = (() => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");
    
    const productImage = document.createElement("img");
    productImage.src = "https://via.placeholder.com/150";
    productImage.alt = "Product Image";
    
    const productName = document.createElement("h3");
    productName.innerHTML = "Product Name";
    
    const startingPrice = document.createElement("p");
    startingPrice.innerHTML = "$100.00";
    
    const countdownTimer = document.createElement("p");
    countdownTimer.innerHTML = `Countdown: ${countdown1hr}`;
    
    productCard.appendChild(productImage);
    productCard.appendChild(productName);
    productCard.appendChild(startingPrice);
    productCard.appendChild(countdownTimer);
    
    const updateTimer = () => {
        const now = Date.now();
        const distance = countdown1hr - now;

        if (distance <= 0) {
            countdownTimer.innerHTML = "Auction ended!";
            clearInterval(timerInterval); // Stoppa uppdateringen när tiden är slut
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownTimer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    };

    // Starta en timer som uppdaterar varje sekund
    const timerInterval = setInterval(updateTimer, 1000);

    // Kör uppdateringen direkt för att visa initial tid
    updateTimer();

    return productCard;
});

// secound timer, runs at a timer of 8 hour
export const createProductCard2 = (() => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");
    
    const productImage = document.createElement("img");
    productImage.src = "https://via.placeholder.com/150";
    productImage.alt = "Product Image";
    
    const productName = document.createElement("h3");
    productName.innerHTML = "Product Name";
    
    const startingPrice = document.createElement("p");
    startingPrice.innerHTML = "$100.00";
    
    const countdownTimer = document.createElement("p");
    countdownTimer.innerHTML = `Countdown: ${countdown8hr}`;
    
    productCard.appendChild(productImage);
    productCard.appendChild(productName);
    productCard.appendChild(startingPrice);
    productCard.appendChild(countdownTimer);
    
    const updateTimer = () => {
        const now = Date.now();
        const distance = countdown8hr - now;

        if (distance <= 0) {
            countdownTimer.innerHTML = "Auction ended!";
            clearInterval(timerInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownTimer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    };

    const timerInterval = setInterval(updateTimer, 1000);
    updateTimer();
    return productCard;
});

// third timer, runs at a timer of 24 hour
export const createProductCard3 = (() => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");
    
    const productImage = document.createElement("img");
    productImage.src = "https://via.placeholder.com/150";
    productImage.alt = "Product Image";
    
    const productName = document.createElement("h3");
    productName.innerHTML = "Product Name";
    
    const startingPrice = document.createElement("p");
    startingPrice.innerHTML = "$500.00";
    
    const countdownTimer = document.createElement("p");
    countdownTimer.innerHTML = `Countdown: ${countdown24hr}`;
    
    productCard.appendChild(productImage);
    productCard.appendChild(productName);
    productCard.appendChild(startingPrice);
    productCard.appendChild(countdownTimer);
    
    const updateTimer = () => {
        const now = Date.now();
        const distance = countdown24hr - now;

        if (distance <= 0) {
            countdownTimer.innerHTML = "Auction ended!";
            clearInterval(timerInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownTimer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    };

    const timerInterval = setInterval(updateTimer, 1000);
    updateTimer();
    return productCard;
});