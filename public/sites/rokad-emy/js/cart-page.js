const cartItems = document.getElementById("cartItems");

const totalPrice = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart(){

cartItems.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

total += 1000000;

cartItems.innerHTML += `

<tr>

<td>محصول ${index+1}</td>

<td>1,000,000 تومان</td>

<td>1</td>

<td>1,000,000 تومان</td>

<td>

<button onclick="removeItem(${index})">

🗑

</button>

</td>

</tr>

`;

});

totalPrice.innerHTML=total.toLocaleString()+" تومان";

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

renderCart();

}

renderCart();
