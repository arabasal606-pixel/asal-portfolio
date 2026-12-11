/*=================================
        SHOPPING CART
==================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");
const floatingCartCount = document.getElementById("floating-cart-count");

updateCartCount();

const buttons = document.querySelectorAll(".add-cart");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        cart.push({

            id: Date.now()

        });

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert("محصول به سبد خرید اضافه شد 🛍️");

    });

});

function updateCartCount() {

    if(cartCount){

        cartCount.innerText = cart.length;

    }

    if(floatingCartCount){

        floatingCartCount.innerText = cart.length;

    }

}
