import { useState } from 'react'
import './App.css'

const items = [
  {
    id: 1,
    name: "Lip Liner",
    price: "",
    img: "https://www.sephora.com.mx/on/demandware.static/-/Sites-masterCatalog_Sephora/es_MX/dw12aaad15/images/hi-res/boletos/Jazmin/ANASTASIA/689304187497%20-%20Dusty%20Rose%203.jpg",
    link: "https://www.sephora.com.mx/products-574975.html?utm_source=google&utm_medium=cpc&utm_campaign=Elo_EC_Sephora_PMax_Ventas&gad_source=1&gad_campaignid=17613404335&gclid=Cj0KCQjwh5vFBhCyARIsAHBx2wyNhaOECD__iddHJYJBHn-U44OVfmTLr5HvDrcFXLESLOWQuZFSvQ8aAo1EEALw_wcB",
  },
  {
    id: 2,
    name: "Brochas",
    price: "",
    img: "https://www.sephora.com.mx/dw/image/v2/BFJC_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/es_MX/dwcd2236c4/images/hi-res/boletos/Roc%C3%ADo%20Mart%C3%ADnez/SEPHORA%20COLLECTION/ALTAS%20NOV/3378872236856_1.jpg?sw=1200&sh=1200&sm=fit",
    link: "https://www.sephora.com.mx/products-697583.html",
  },
  {
    id: 4,
    name: "Contour",
    price: "",
    img: "https://www.sephora.com.mx/dw/image/v2/BFJC_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/es_MX/dw63a57679/images/hi-res/contouring-clinique-clinique-chubby-stick-scultping-contour020714731847A.jpg?sw=1200&sh=1200&sm=fit",
    link: "https://www.sephora.com.mx/products/default-322520.html?origin=autocomplete&p=contour%2520clinique&ranking=1&typeclick=3&ac_pos=header",
  },
  {
    id: 5,
    name: "Blush",
    price: "",
    img: "https://www.sephora.com.mx/on/demandware.static/-/Sites-masterCatalog_Sephora/es_MX/dw1145de86/images/hi-res/boletos/Roc%C3%ADo%20Mart%C3%ADnez/MAKEUP%20BY%20MARIO/MBM%20MARZO/810050381017_1.jpg",
    link: "https://www.sephora.com.mx/products-570491.html",
  },
  /* {
    id: 6,
    name: "Blush",
    price: "",
    img: "https://www.sephora.com.mx/on/demandware.static/-/Sites-masterCatalog_Sephora/es_MX/dw788adcef/images/hi-res/boletos/Dany%20Sanchez/Benefit/cejas-benefit-precisely-my-brow-pencil-tono-6-602004071354-A.jpg",
    link: "https://www.sephora.com.mx/products/03-medium-light-to-medium-brown-redheads-neutral-warm-352826.html",
  },*/
];

function App() {
  return (
    <div className="wishlist-page">
      <h1 className="wishlist-title">Mi Wishlist</h1>
      <div className="wishlist-container">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="wishlist-item"
          >
            <div className="image-container">
              <img src={item.img} alt={item.name} />
              <div className="price">{item.price}</div>
            </div>
            <div className="name">{item.name}</div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default App
