

export const createProductCard = (title: string, startingPrice: number, createdBy: string) => {
    const card = document.createElement("div");
    card.className = "product-card";
  
    const titleElement = document.createElement("h2");
    titleElement.textContent = title;
  
    const priceElement = document.createElement("p");
    priceElement.textContent = `Starting Price: $${startingPrice}`;
  
    const createdByElement = document.createElement("p");
    createdByElement.textContent = `Created By: ${createdBy}`;
  
    card.appendChild(titleElement);
    card.appendChild(priceElement);
    card.appendChild(createdByElement);
  
    return card;
  };
