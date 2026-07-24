const products = [
    {
        id:1,
        name:"Keyboard",
        price:25.50
    },
    {
        id:2,
        name:"Mouse",
        price:12.00
    },
    {
        id:3,
        name:"Monitor",
        price:149.99
    },
    {
        id:4,
        name:"USB Hub",
        price:18.75
    }
];

let cart=[];

const productsDiv=document.getElementById("products");
const cartItems=document.getElementById("cart-items");
const total=document.getElementById("total");
const cartCount=document.getElementById("cart-count");

function displayProducts(){

    productsDiv.innerHTML="";

    products.forEach(product=>{

        productsDiv.innerHTML+=`
        <div class="card">
            <h2>${product.name}</h2>
            <p>$${product.price.toFixed(2)}</p>

            <button onclick="addToCart(${product.id})">
                Add to cart
            </button>
        </div>
        `;

    });

}

displayProducts();

function addToCart(id){

    let item=cart.find(p=>p.id===id);

    if(item){
        item.qty++;
    }else{

        let product=products.find(p=>p.id===id);

        cart.push({
            ...product,
            qty:1
        });
    }

    updateCart();

}

function removeItem(id){

    let item=cart.find(p=>p.id===id);

    item.qty--;

    if(item.qty<=0){
        cart=cart.filter(p=>p.id!==id);
    }

    updateCart();

}

function updateCart(){

    cartItems.innerHTML="";

    let sum=0;
    let count=0;

    cart.forEach(item=>{

        sum+=item.price*item.qty;
        count+=item.qty;

        cartItems.innerHTML+=`

        <div class="cart-item">

            <div>
                ${item.name} x ${item.qty}
            </div>

            <div>
                $${(item.price*item.qty).toFixed(2)}

                <button
                class="remove"
                onclick="removeItem(${item.id})">
                -
                </button>

            </div>

        </div>

        `;

    });

    total.innerHTML="$"+sum.toFixed(2);

    cartCount.innerHTML=count;

}

updateCart();