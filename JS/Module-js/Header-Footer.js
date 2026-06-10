let header = document.getElementById("header");
let footer = document.getElementById("footer");
let sidebar = document.getElementById("sidebar");


header.innerHTML = `
 <div class="top-bar">
            <div class="container">
                <div class="row align-items-center">

                    <div class="col-lg-6 d-flex flex-wrap">
                        <a href="#"><i class="bi bi-telephone"></i>+92 (31402) 88803</a>
                        <a href="Index.html"><i class="bi bi-envelope"></i> Fashoin@gmail.com</a>
                    </div>

                    

                </div>
            </div>
        </div>



        <div class="main-header">
            <div class="container">
                <div class="row align-items-center g-4">

                    <div class="col-lg-6">
                        <div class="logo">Trend Mart</div>
                    </div>

                    <div class="col-lg-6">
                        <div class="search-box">
                            <input type="text" placeholder="Search for products...">
                            <button class="search-btn">
                                <i class="bi bi-search"></i>
                            </button>
                        </div>
                    </div>

                    

                </div>
            </div>
        </div>



        <nav class="navbar navbar-expand-lg custom-navbar">
            <div class="container">

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>

               <div class="collapse navbar-collapse justify-content-between" id="navbarNav">

                    <ul class="navbar-nav">

                        <li class="nav-item">
                            <a class="nav-link" href="Index.html">Home</a>
                        </li>

                        <li class="nav-item"> 
                            <a class="nav-link" href="About.html">About</a>
                        </li>

             
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                Category
                            </a>

                            <ul id="dropdown" class="dropdown-menu text-capitalize">
                                
                            </ul>
                        </li>


                        <li class="nav-item">
                            <a class="nav-link" href="Contact.html">Contact</a>
                        </li>

                    </ul>
                    <div class="header-icons">
                            <div class="icon-box">
                                <i id="Cart" class="bi bi-cart3"></i>
                                <span>Cart</span>
                                <div class="badge-custom">0</div>
                            </div>

                        </div>

                </div>

            </div>
        </nav>



        <div id="flash-sale" class="flash-sale">
            ⚡ Flash Sale! Up to 70% off on selected items
        </div>
`;
footer.innerHTML = `
<div class="container">
    <div class="row g-5 mt-3">
 
      <!-- Col 1 – Brand -->
      <div class="col-lg-3 col-md-6">
        <a href="#" class="ft-logo">Trend Mart</a>
        <p class="ft-desc">
         Trend Mart provides stylish, affordable, high-quality clothing with a smooth shopping experience. Stay updated for new trends and offers.
        </p>
        <p class="ft-connect-label">Connect With Us</p>
        <div class="ft-socials">
         <a href="https://www.tiktok.com/@orvacode.official" class="ft-social-btn" title="X / Twitter"><i class="bi bi-tiktok"></i></a>
          <a href="https://api.whatsapp.com/send/?phone=923140288803&text=Hello%20Orvecode%20I%20want%20a%20website&type=phone_number&app_absent=0" target="_blank" class="ft-social-btn" title="Facebook"><i class="bi bi-whatsapp"></i></a>
          <a href="https://www.linkedin.com/in/orva-code-b9019040b" class="ft-social-btn" title="LinkedIn"><i class="bi bi-linkedin"></i></a>
          <a href="https://www.instagram.com/orvacode.official/" class="ft-social-btn" title="Instagram"><i class="bi bi-instagram"></i></a>
        </div>
      </div>
 
      <!-- Col 2 – Shop -->
      <div class="col-lg-2 col-md-6 col-6">
        <h6 class="ft-col-title">Shop</h6>
        <ul class="ft-links">
          <li><a href="Index.html">Home</a></li>
          <li><a href="About.html">About</a></li>
         <li><a href="Product.html?category=fragrances">Fragrances</a></li>
<li><a href="Product.html?category=beauty">Beauty</a></li>
<li><a href="Product.html?category=furniture">Furniture</a></li>
<li><a href="Product.html?category=groceries">Groceries</a></li>
        </ul>
      </div>
 

      <div class="col-lg-2 col-md-6 col-6">
        <h6 class="ft-col-title">Support</h6>
        <ul class="ft-links">
         <li><a href="Contact.html#help">Help Center</a></li>
<li><a href="Contact.html#order">Order Status</a></li>
<li><a href="Contact.html#shipping">Shipping Info</a></li>
<li><a href="Contact.html#returns">Returns & Exchanges</a></li>
<li><a href="Contact.html#size">Size Guide</a></li>
<li><a href="Contact.html">Contact Us</a></li>
        </ul>
      </div>

      <div class="col-lg-4 col-md-6">
        <h6 class="ft-col-title">Contact Information</h6>
        <ul class="ft-contact-list">
 
          <li class="ft-contact-item">
            <div class="ft-contact-icon"><i class="bi bi-geo-alt"></i></div>
            <span class="ft-contact-text">Dolman Mall Karachi</span>
          </li>
 
          <li class="ft-contact-item">
            <div class="ft-contact-icon"><i class="bi bi-telephone"></i></div>
            <span class="ft-contact-text">+92 (31402) 88803</span>
          </li>
 
          <li class="ft-contact-item">
            <div class="ft-contact-icon"><i class="bi bi-envelope"></i></div>
            <span class="ft-contact-text">Fashoin@gmail.com</span>
          </li>
 
          <li class="ft-contact-item">
            <div class="ft-contact-icon"><i class="bi bi-clock"></i></div>
            <span class="ft-contact-text">
              Monday-Friday: 9am-6pm<br>
              Saturday: 10am-4pm<br>
              Sunday: Closed
            </span>
          </li>
 
        </ul>  
      </div>
 
    </div>
  </div>
</footer>
 
<div class="footer-bottom">
  <div class="container">
    <div class="row align-items-center gy-2">
 

      <div class="col-md-6">
        <p class="ft-copy">
          © Copyright <a href="#">Fashion Store</a>. All Rights Reserved.<br>
        </p>
      </div>
 
      <div class="col-md-6">
        <div class="ft-pay-icons">
          <div class="ft-pay-icon"><i class="bi bi-credit-card"></i></div>
          <div class="ft-pay-icon"><i class="bi bi-paypal"></i></div>
          <div class="ft-pay-icon"><i class="bi bi-apple"></i></div>
          <div class="ft-pay-icon"><i class="bi bi-google"></i></div>
          <div class="ft-pay-icon"><i class="bi bi-shop"></i></div>
          <div class="ft-pay-icon"><i class="bi bi-cash"></i></div>
        </div>
        <div class="ft-legal">
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
          <a href="#">Cookies</a>
        </div>
      </div>
 
    </div>
  </div>
</div>
 
<a href="#header" class="scroll-top-btn" title="Back to top">
  <i class="bi bi-arrow-up"></i>
</a>
`;

document.querySelector(".scroll-top-btn").addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

fetch("https://dummyjson.com/products")
  .then((response) => response.json())
  .then((data) => {
    let dropdown = document.getElementById("dropdown");
    let products = [];
    let categ = [];
    products = data.products;

    for (let i = 0; i < products.length; i++) {
      if (!categ.includes(products[i].category)) {
        categ.push(products[i].category);
      }
    }
    dropdown.innerHTML = "";
    for (let b = 0; b < categ.length; b++) {
      dropdown.innerHTML += `
            <li><a class="dropdown-item" href="#" category="${categ[b]}">${categ[b]}</a></li>
            `;
    }

    let item = document.querySelectorAll(".dropdown-item");
    for (let c = 0; c < item.length; c++) {
      item[c].addEventListener("click", function () {
        let selectedCategory = item[c].getAttribute("category");
        window.location.href = `Product.html?category=${selectedCategory}`;
      });
    }
    let params = new URLSearchParams(window.location.search);

    let category = decodeURIComponent(params.get("category"));
    let product_banner = document.getElementById("banner");

    if (product_banner) {
      product_banner.innerHTML = `
    
<ol class="page-breadcrumb">
  <li><a href="Index.html">Home</a></li>
  <li class="active">${category}</li>
</ol>

<h1 class="page-title">${category}</h1>
`;
    }
    let productsGrid = document.getElementById("productsGrid");
    if (productsGrid && category) {
      productsGrid.innerHTML = "";
      for (let a = 0; a < products.length; a++) {
        if (category == products[a].category) {
          productsGrid.innerHTML += `
      
     <div class="product-item" productID="${products[a].id}"  data-category="${products[a].category}">
            <div class="sg-img-wrap">
              <span class="sg-badge sale">${products[a].brand || "Groceries"}</span>
              <img src="${products[a].thumbnail}" alt="${products[a].title}" />
              <div class="sg-overlay">
                <button  productID="${products[a].id}" class="sg-btn-cart Cartbtn"><i class="bi bi-cart3"></i> Add to Cart</button>
                <div class="sg-overlay-icons">
                  
                  <button class="sg-icon-btn single-page" singlepageid="${products[a].id}" title="Quick View"><i class="bi bi-eye"></i></button>
                </div>
              </div>
            </div>
            <div class="sg-body">
              <p class="sg-name">${products[a].title}</p>
              <div class="sg-price">
                <span class="sg-price-new">$${Math.floor(products[a].price - (products[a].price * products[a].discountPercentage) / 100)}.00</span>
                <span class="sg-price-old">${products[a].price}</span>
              </div>
              <div class="sg-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <i class="bi bi-star-half"></i>
                <span class="sg-count">${products[a].rating}</span>
              </div>
            </div>
          </div>
      `;
        }
      }
    }

    let productsGridHome = document.getElementById("productsGridHome");
    for (let z = 0; z <= 7; z++) {
      if (productsGridHome) {
        productsGridHome.innerHTML += `
      
     <div class="product-item" productID="${products[z].id}"  data-category="${products[z].category}">
            <div class="sg-img-wrap">
              <span class="sg-badge sale">${products[z].brand || "Groceries"}</span>
              <img src="${products[z].thumbnail}" alt="${products[z].title}" />
              <div class="sg-overlay">
                <button  productID="${products[z].id}" class="sg-btn-cart Cartbtn"><i class="bi bi-cart3"></i> Add to Cart</button>
                <div class="sg-overlay-icons">
                  
                  <button class="sg-icon-btn single-page" singlepageid="${products[z].id}" title="Quick View"><i class="bi bi-eye"></i></button>
                 
                </div>
              </div>
            </div>
            <div class="sg-body">
              <p class="sg-name">${products[z].title}</p>
              <div class="sg-price">
                <span class="sg-price-new">$${Math.floor(products[z].price - (products[z].price * products[z].discountPercentage) / 100)}.00</span>
                <span class="sg-price-old">${products[z].price}</span>
              </div>
              <div class="sg-stars">
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                <i class="bi bi-star-half"></i>
                <span class="sg-count">${products[z].rating}</span>
              </div>
            </div>
          </div>
      `;
      }
    }
  });

document.addEventListener("click", (e) => {
  let single_page = e.target.closest(".single-page");

  if (single_page) {
    let singlepageID = single_page.getAttribute("singlepageid");
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((response) => {
        let products = response.products;
        window.location.href = `http://127.0.0.1:5500/Detail-page.html?ProductId=${singlepageID}`;
      });
  }
});
let singlapageParams = new URLSearchParams(window.location.search);

let signlepageID = singlapageParams.get("ProductId");
let signlepageInner = document.getElementById("singlepage");
fetch("https://dummyjson.com/products")
  .then((res) => res.json())
  .then((response) => {
    let single_page_products = [];

    single_page_products = response.products;

    for (let v = 0; v < single_page_products.length; v++) {
      if (single_page_products[v].id == signlepageID) {
        let reviewsHTML = "";

        for (let r = 0; r < single_page_products[v].reviews.length; r++) {
          reviewsHTML += `
      
      <div class="rv-card">
        <div class="rv-card-top">

          <div class="rv-user">
            <img
              src="https://i.pravatar.cc/46?img=${r + 10}"
              alt="User"
              class="rv-avatar"
            />

            <div>
              <p class="rv-user-name">
                ${single_page_products[v].reviews[r].reviewerName}
              </p>

              <p class="rv-user-date">
                ${single_page_products[v].reviews[r].date}
              </p>
            </div>
          </div>

          <div class="rv-card-stars">
             ${
               single_page_products[v].reviews[r].rating >= 1
                 ? `<i class="bi bi-star-fill"></i>`
                 : ""
             }

  ${
    single_page_products[v].reviews[r].rating >= 2
      ? `<i class="bi bi-star-fill"></i>`
      : ""
  }

  ${
    single_page_products[v].reviews[r].rating >= 3
      ? `<i class="bi bi-star-fill"></i>`
      : ""
  }

  ${
    single_page_products[v].reviews[r].rating >= 4
      ? `<i class="bi bi-star-fill"></i>`
      : ""
  }

  ${
    single_page_products[v].reviews[r].rating >= 5
      ? `<i class="bi bi-star-fill"></i>`
      : ""
  }

          </div>

        </div>

        <p class="rv-card-text">
          ${single_page_products[v].reviews[r].comment}
        </p>

      </div>
      `;
        }

        signlepageInner.innerHTML += `
    <div class="row g-5 mb-5 py-5">
            <div class="col-lg-6">
              <div class="pd-gallery">
                <div class="pd-thumbs">
                  <div class="pd-thumb active">
                    <img
                      src="${single_page_products[v].images[0] || single_page_products[v].thumbnail}"
                      alt="Thumb 1"
                    />
                  </div>
                  <div class="pd-thumb">
                    <img
                      src="${single_page_products[v].images[0] || single_page_products[v].thumbnail}"
                      alt="Thumb 2"
                    />
                  </div>
                  <div class="pd-thumb">
                    <img
                      src="${single_page_products[v].images[1] || single_page_products[v].thumbnail}"
                      alt="Thumb 3"
                    />
                  </div>
                  <div class="pd-thumb">
                    <img
                      src="${single_page_products[v].images[2] || single_page_products[v].thumbnail}"
                      alt="Thumb 4"
                    />
                  </div>
                  <div class="pd-thumb">
                    <img
                      src="${single_page_products[v].thumbnail}"
                      alt="Thumb 5"
                    />
                  </div>
                </div>

                <!-- Main image -->
                <div class="pd-main-img-wrap">
                  
                  <img
                    id="mainImg"
                    class="pd-main-img"
                    src="${single_page_products[v].thumbnail}"
                    alt="Product Main"
                  />
                 
                </div>
              </div>
            </div>
            <div class="col-lg-6">
              <div class="pd-info">
                <div
                  class="d-flex justify-content-between align-items-center mb-1"
                >
                  <p class="pd-category">${single_page_products[v].brand || single_page_products[v].tags[0]}</p>
                  <button class="pd-share-btn">
                    <i class="bi bi-share"></i>
                  </button>
                </div>

                <h1 class="pd-title">
                  ${single_page_products[v].title}
                </h1>

                <div class="pd-stars-row">
                  <div class="pd-stars">
                    <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-half half"></i>
                  </div>
                  <span class="pd-rating-num">${single_page_products[v].rating}</span>
                  <span class="pd-reviews">42 Reviews</span>
                </div>

                <div class="pd-price-box">
                  <span class="pd-price-new">$${Math.floor(single_page_products[v].price - (single_page_products[v].price * single_page_products[v].discountPercentage) / 100)}.00</span>
                  <span class="pd-price-old">$${single_page_products[v].price}</span>
                  <span class="pd-save-badge">Save 17%</span>
                  <div class="pd-stock">
                    <i class="bi bi-check-circle-fill"></i>
                    ${single_page_products[v].availabilityStatus} &nbsp;<span
                      style="color: var(--muted); font-weight: 400"
                      >(24 items left)</span
                    >
                  </div>
                </div>

                <!-- Description -->
                <p class="pd-desc">
                  ${single_page_products[v].description}
                </p>

                <!-- Color -->

                <!-- Size -->

                <!-- Quantity -->
                

                <!-- Actions -->
                <div class="pd-actions">
                  <button class="btn-add-cart Cartbtn" productID="${single_page_products[v].id}">
                    <i class="bi bi-cart3"></i> Add to Cart
                  </button>
                 
                </div>

                <!-- Benefits -->
                <div class="pd-benefits">
                  <div class="pd-benefit">
                    <i class="bi bi-truck"></i>
                    <span class="pd-benefit-title">Free Shipping</span>
                    <span class="pd-benefit-sub">On orders over $50</span>
                  </div>
                  <div class="pd-benefit">
                    <i class="bi bi-arrow-repeat"></i>
                    <span class="pd-benefit-title">30-Day Returns</span>
                    <span class="pd-benefit-sub">Hassle-free returns</span>
                  </div>
                  <div class="pd-benefit">
                    <i class="bi bi-shield-check"></i>
                    <span class="pd-benefit-title">2-Year Warranty</span>
                    <span class="pd-benefit-sub">Full coverage</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="pd-tabs-wrap">
            <div class="pd-tab-header">
              <span class="pd-tab-header-title">Product Description</span>
            </div>

            <div class="pd-tab-body">
              <h5 class="pd-section-title">Product Overview</h5>
              <p class="pd-section-text">
                ${single_page_products[v].description}
              </p>

              <div class="pd-features-grid">
                <div>
                  <p class="pd-feature-col-title">Key Features</p>
                  <ul class="pd-feature-list">
                    <li>
                      <i class="bi bi-check-circle"></i> Lorem ipsum dolor sit
                      amet, consectetur adipiscing elit
                    </li>
                    <li>
                      <i class="bi bi-check-circle"></i> Vestibulum at lacus
                      congue, suscipit elit nec, tincidunt orci
                    </li>
                    <li>
                      <i class="bi bi-check-circle"></i> Phasellus egestas nisi
                      vitae lectus imperdiet venenatis
                    </li>
                    <li>
                      <i class="bi bi-check-circle"></i> Suspendisse vulputate
                      quam diam, et consectetur augue
                    </li>
                    <li>
                      <i class="bi bi-check-circle"></i> Aenean dapibus urna eget
                      nisi pharetra, in iaculis nulla
                    </li>
                  </ul>
                </div>

                <div>
                  <p class="pd-feature-col-title">What's in the Box</p>
                  <ul class="pd-box-list">
                    <li>
                      <i class="bi bi-box-seam"></i> Lorem Ipsum Wireless
                      Headphones
                    </li>
                    <li><i class="bi bi-box-seam"></i> Carrying Case</li>
                    <li><i class="bi bi-box-seam"></i> USB-C Charging Cable</li>
                    <li><i class="bi bi-box-seam"></i> 3.5mm Audio Cable</li>
                    <li><i class="bi bi-box-seam"></i> User Manual</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="pd-tabs-wrap mt-4">
            <div class="pd-tab-header">
              <span class="pd-tab-header-title" style="color: var(--dark)"
                >Technical Specifications</span
              >
            </div>
            <div class="pd-tab-body">
              <table class="pd-specs-table">
                <tr>
                  <td>Brand</td>
                  <td>${single_page_products[v].brand}</td>
                </tr>
                <tr>
                  <td>Model</td>
                  <td>${single_page_products[v].sku}</td>
                </tr>
                <tr>
                  <td>Warranty</td>
                  <td>${single_page_products[v].warrantyInformation}</td>
                </tr>
                <tr>
                  <td>Shipping</td>
                  <td>${single_page_products[v].shippingInformation}</td>
                </tr>
                <tr>
                  <td>Availability</td>
                  <td>${single_page_products[v].availabilityStatus}</td>
                </tr>
              </table>
            </div>
          </div>

          <div class="pd-reviews-wrap mt-4">
            <div class="pd-tab-header">
              <span class="pd-tab-header-title">Customer Reviews (42)</span>
            </div>

            <div class="rv-summary">
              <div class="rv-score-box">
                <div class="rv-big-num">${single_page_products[v].rating}</div>
                <div class="rv-big-stars">
                  <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                  <i class="bi bi-star-half half"></i>
                </div>
                <p class="rv-based">Based on 7 reviews</p>
              </div>

              <div class="rv-bars">
                <div class="rv-bar-row">
                  <span class="rv-bar-label">5 stars</span>
                  <div class="rv-bar-track">
                    <div class="rv-bar-fill" style="width: 64%"></div>
                  </div>
                  <span class="rv-bar-count">27</span>
                </div>
                <div class="rv-bar-row">
                  <span class="rv-bar-label">4 stars</span>
                  <div class="rv-bar-track">
                    <div class="rv-bar-fill" style="width: 24%"></div>
                  </div>
                  <span class="rv-bar-count">10</span>
                </div>
                <div class="rv-bar-row">
                  <span class="rv-bar-label">3 stars</span>
                  <div class="rv-bar-track">
                    <div class="rv-bar-fill" style="width: 7%"></div>
                  </div>
                  <span class="rv-bar-count">3</span>
                </div>
                <div class="rv-bar-row">
                  <span class="rv-bar-label">2 stars</span>
                  <div class="rv-bar-track">
                    <div class="rv-bar-fill" style="width: 2%"></div>
                  </div>
                  <span class="rv-bar-count">1</span>
                </div>
                <div class="rv-bar-row">
                  <span class="rv-bar-label">1 star</span>
                  <div class="rv-bar-track">
                    <div class="rv-bar-fill" style="width: 2%"></div>
                  </div>
                  <span class="rv-bar-count">1</span>
                </div>
              </div>
            </div>

           <div class="rv-cards">
   ${reviewsHTML}
</div>
          </div>
    `;
    let thumbs = document.querySelectorAll(".pd-thumb img");
let mainImg = document.getElementById("mainImg");

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", function () {
    mainImg.src = this.src;
  });
});
let plus = document.querySelector(".plus");
let minus = document.querySelector(".minus");
let input = document.querySelector(".pd-qty-input");

plus.addEventListener("click", function () {
  input.value = Number(input.value) + 1;
});

minus.addEventListener("click", function () {
  if (input.value > 1) {
    input.value = Number(input.value) - 1;
  }
});
      }
    }
  });
