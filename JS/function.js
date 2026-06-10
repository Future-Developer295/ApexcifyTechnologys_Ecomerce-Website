let hero_sec = document.getElementById("hero-sec");

let index = 0;
const bannerData = [
  {
    tagline: "Furniture",
    heading: "Premium  Products",
    span: "Quality",
    dis: "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.",
    offer: "14.44%",
    image: "Asset/Categery image/product-2.webp",
    flashSale:
      "🔥 Trending Collection with Guaranteed Quality & Amazing Deals!",
    bestsale: "2499.99",
    offerprice: "2139.00",
    herf: "Product.html?category=furniture",
  },
  {
    tagline: "Perfumes",
    heading: "Season Up To 50% Off",
    span: "Sale",
    dis: "Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It's a modern and romantic scent.",
    offer: "15%",
    image:
      "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp",
    flashSale: "⚡ Flash Sale! Up to 70% off on selected items",
    bestsale: "79.99",
    offerprice: "68.00",
    herf: "Product.html?category=fragrances",
  },
  {
    tagline: "Beauty",
    heading: "Premium  Products",
    span: "Quality",
    dis: "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    offer: "20%",
    image:
      "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
    flashSale:
      "🔥 Trending Collection with Guaranteed Quality & Amazing Deals!",
    bestsale: "9.99",
    offerprice: "8.00",
    herf: "Product.html?category=beauty",
  },
];

function showBanner() {
  if (hero_sec) {
    hero_sec.innerHTML = `
  <div class="col-lg-6 col-md-12 hero-content"> <div class="badge-limited">${bannerData[index].tagline}</div><h1 class="hero-title">${bannerData[index].heading}<span class="highlight">${bannerData[index].span}</span></h1> <p class="hero-desc"> ${bannerData[index].dis} </p> <a href="${bannerData[index].herf}" class="btn-shop"> Shop Sale <i class="bi bi-arrow-right"></i> </a>     </div> </div> <div class="hero-arrows"> <button id="prev" class="arrow-btn"><i class="bi bi-chevron-left"></i></button> <button id="next" class="arrow-btn"><i class="bi bi-chevron-right"></i></button> </div> </div> <div class="col-lg-6 col-md-12 hero-img-wrap mt-5 mt-lg-0"> <div class="badge-discount"> ${bannerData[index].offer} <br><span>OFF</span> </div> <!-- Shoe image (using a public placeholder sneaker SVG as fallback) --> <img src="${bannerData[index].image}" alt=""> <div class="best-seller-card"> <div class="bs-label">Best Seller</div> <div> <span class="price-old">$${bannerData[index].bestsale}</span> <span class="price-new">$${bannerData[index].offerprice}</span> </div> </div>
  `;
  }

  let prev = document.getElementById("prev");
  let next = document.getElementById("next");

  if (next) {
    next.addEventListener("click", function () {
      index++;

      if (index >= bannerData.length) {
        index = 0;
      }
      showBanner();
    });
  }
  if (prev) {
    prev.addEventListener("click", function () {
      index--;

      if (index < 0) {
        index = bannerData.length - 1;
      }
      showBanner();
    });
  }
}

showBanner();
setInterval(() => {
  index++;

  if (index >= bannerData.length) {
    index = 0;
  }

  showBanner();
}, 4000);

let btn_checkout = document.getElementById("btn-checkout");
if (btn_checkout) {
  btn_checkout.addEventListener("click", function () {
    alert("Proceed to Checkout (Coming Soon)");
  });
}
