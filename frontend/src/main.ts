import "./style.css";
import { createProductCard, createProductCard2, createProductCard3 } from "./htmlHelpers";

document.getElementById("mainContent")?.appendChild(createProductCard());
document.getElementById("mainContent")?.appendChild(createProductCard2());
document.getElementById("mainContent")?.appendChild(createProductCard3());