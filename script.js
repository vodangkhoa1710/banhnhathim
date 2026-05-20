// ===== GIỎ HÀNG =====

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];


// ===== THÊM VÀO GIỎ =====

function addToCart(name, price, image){

    let product =
    cart.find(item => item.name === name);

    if(product){

        product.quantity++;

    }else{

        cart.push({

            name: name,
            price: price,
            image: image,
            quantity: 1

        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Đã thêm vào giỏ hàng");

}


// ===== HIỂN THỊ GIỎ HÀNG =====

function renderCart(){

    let cartList =
    document.getElementById("cart-list");

    let total =
    document.getElementById("total");

    // nếu không phải cart.html thì bỏ qua
    if(!cartList || !total){
        return;
    }

    cartList.innerHTML = "";

    let totalMoney = 0;

    cart.forEach((item,index)=>{

        totalMoney +=
        item.price * item.quantity;

        cartList.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}">

            <div class="cart-info">

                <h3>
                    ${item.name}
                </h3>

                <div class="quantity-box">

                    <button onclick="decrease(${index})">

                        -

                    </button>

                    <span>

                        ${item.quantity}

                    </span>

                    <button onclick="increase(${index})">

                        +

                    </button>

                </div>

                <h4>

                    ${(item.price * item.quantity).toLocaleString()}đ

                </h4>

            </div>

        </div>

        `;

    });

    total.innerHTML =
    totalMoney.toLocaleString() + "đ";

}


// ===== TĂNG =====

function increase(index){

    cart[index].quantity++;

    saveCart();

}


// ===== GIẢM =====

function decrease(index){

    cart[index].quantity--;

    if(cart[index].quantity <= 0){

        cart.splice(index,1);

    }

    saveCart();

}


// ===== SAVE =====

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();

}


// ===== LOAD =====

renderCart();