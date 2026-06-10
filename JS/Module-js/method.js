import { Addtocart } from "./Addtocart.js";
let obj = new Addtocart;
let readCard = obj.read();

let viewCart = document.getElementById("cart-inner");
let total = document.getElementById("os-total");
let grandTotal = 0;
if(readCard.length === 0){
        viewCart.innerHTML=`
       <h3 style="padding:50px;display:flex;justify-content:center;align-item:center; color: #ff4d4f;color: #ff6b6b;"> <i class="bi bi-cart-x"></i>
  <p>Cart is Empty</p></h3>
        `
    }
else{
    for(let i= 0; i<readCard.length;i++){
    grandTotal += Number(readCard[i].total);
if(viewCart){
   viewCart.innerHTML +=`
 <div class="cart-row" cartID="${readCard[i].id}"  id="row-1">
          <div class="cart-product">
            <img
              src="${readCard[i].image}"
              alt="${readCard[i].namez}" class="cart-product-img"

            />
            <div class="cart-product-info">
              <p class="cart-product-name">${readCard[i].namez}</p>
              <button  cartID="${readCard[i].id}" class="cart-remove-btn">
                <i class="bi bi-trash3"></i> Remove
              </button>
            </div>
          </div>
          <div class="cart-price">
            <span class="cp-new">$${readCard[i].price}</span>
          </div>
          <div class="cart-qty">
            <button  class="qty-btn minus"><i class="bi bi-dash"></i></button>
            <input  type="text"  class="qty-input input" value="${readCard[i].quantity}" min="1"  />
            <button  class="qty-btn plus"><i class="bi bi-plus"></i></button>
          </div>
          <div class="cart-total" data-unit="89.99">$${readCard[i].total}</div>
        </div>
`;
}
  total.innerHTML = `$${Math.floor(grandTotal)}.00`;
}
}
let plusBtns = document.querySelectorAll(".plus");
let minusBtns = document.querySelectorAll(".minus");
let inputs = document.querySelectorAll(".input");

plusBtns.forEach((btn, index) => {
    btn.addEventListener("click", function () {
        inputs[index].value++;
        let cartrow =btn.closest(".cart-row")
        let cartID = cartrow.getAttribute("cartID")
        obj.update(cartID,Number(inputs[index].value))
    });
});

minusBtns.forEach((btn, index) => {
    btn.addEventListener("click", function () {
        if (inputs[index].value > 1) {
            inputs[index].value--;
        }
         let cartrow =btn.closest(".cart-row")
        let cartID = cartrow.getAttribute("cartID")
        obj.update(cartID,Number(inputs[index].value))
    });
});

