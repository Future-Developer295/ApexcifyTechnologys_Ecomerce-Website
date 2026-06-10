let cartIcon = document.getElementById("Cart");
if(cartIcon){
  cartIcon.addEventListener("click", function () {
  window.location.href = "http://127.0.0.1:5500/Cart.html";
});
}
export class Addtocart {
  cart = JSON.parse(localStorage.getItem("cartData")) || [];

  create(id) {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        let product = [];
        product = data.products;
        let quantity = 1;
        let exit = this.cart.find((item) => item.id == id);

        if (exit) {
          exit.quantity += 1;
         exit.total = exit.price * quantity;
          localStorage.setItem("cartData", JSON.stringify(this.cart));
          return;
        }
        for (let i = 0; i < product.length; i++) {
          if (product[i].id == id) {
            let productObject = {
              id: product[i].id,
              namez: product[i].title,
              image: product[i].thumbnail,
              price: product[i].price,
              quantity: quantity,
              total: product[i].price * quantity,
            };

            this.cart.push(productObject);
            localStorage.setItem("cartData", JSON.stringify(this.cart));
            break;
          }
        }
      });
  }
  read() {
    return this.cart;
  }
  update(id, quantity) {
    let product = this.cart.find((item) => item.id == id);

    if (product) {
      product.quantity = quantity;

      product.total = product.price * quantity;

      localStorage.setItem("cartData", JSON.stringify(this.cart));
    }
  }
  delete(id) {
    this.cart = this.cart.filter((item) => item.id != id);

    localStorage.setItem("cartData", JSON.stringify(this.cart));
  }
}

let count = document.querySelector(".badge-custom")
let cartCount = localStorage.getItem("cartCount") || 0;
count.innerHTML = cartCount;
document.addEventListener("click", (e) => {
  let btn = e.target.closest(".Cartbtn");
  
  if (btn) {
    let product_id = btn.getAttribute("productID");
    let obj = new Addtocart();
    obj.create(product_id);

   cartCount++;
   localStorage.setItem("cartCount",cartCount);
   count.innerHTML =cartCount;
  }
});

let updatebtn = document.getElementById("cartupdatebtn");
updatebtn.addEventListener("click", function () {

  let obj = new Addtocart();
  obj.update();
  window.location.reload();
  
  
});

document.addEventListener("click", (e) => {
  let removeCart = e.target.closest(".cart-remove-btn");

  if (removeCart) {
    let removecartID = removeCart.getAttribute("cartID");
    let obj = new Addtocart();
    obj.delete(removecartID);
    cartCount-- ;
   localStorage.setItem("cartCount",cartCount);
   count.innerHTML = cartCount;
    window.location.reload();
  }
});
let allcartclear = document.getElementById("allclearCart");
allcartclear.addEventListener("click", function () {
  localStorage.removeItem("cartData");
  localStorage.removeItem("cartCount")
  window.location.reload();
});
