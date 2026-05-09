const products = [
  { id: 1, name: 'Product 1', price: 29.99 },
  { id: 2, name: 'Product 2', price: 49.99 },
  { id: 3, name: 'Product 3', price: 59.99 },
];

const cart = [];

const productList = document.getElementById('product-list');
const cartItems = document.getElementById('cart-items');
const emptyCartMessage = document.getElementById('empty-cart');
const cartTotal = document.getElementById('cart-total');
const totalPriceMessage = document.getElementById('total-price');
const checkoutButton = document.getElementById('checkout-btn');

products.forEach((product) => {
  const productDiv = document.createElement('div');
  productDiv.classList.add('product');
  productDiv.innerHTML = `
  <span>${product.name} - $${product.price.toFixed(2)}</span>
  <button  data-id = ${product.id} >Add To Cart</button>
  `;
  productList.appendChild(productDiv);
});

productList.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON') {
    const productID = parseInt(e.target.getAttribute('data-id'));
    const product = products.find((p) => p.id === productID);
    addToCart(product);
  }
});

function addToCart(product) {
  cart.push(product);
  renderCart();
}

function renderCart() {
  let totalPrice = 0;
  cartItems.innerHTML = '';
  if (cart.length > 0) {
    cartTotal.classList.remove('hidden');
    cart.forEach((item, index) => {
      totalPrice += item.price;
      const cartItem = document.createElement('div');
      cartItem.innerHTML = `
      ${item.name} - $${item.price} <button data-id=${item.id} id = 'remove-btn'>remove item</button>
      `;
      cartItems.appendChild(cartItem);
    });
    totalPriceMessage.innerText = `$${totalPrice.toFixed(2)}`;
    console.log(totalPrice);
  } else {
    totalPriceMessage.innerText = `$0`;
    cartTotal.classList.add('hidden');
    emptyCartMessage.classList.add('hidden');
  }
}

checkoutButton.addEventListener('click', () => {
  cart.length = 0;
  renderCart();
  alert('Checkout Successfully');
});

cartItems.addEventListener('click', (e) => {
  if (e.target.id === 'remove-btn') {
    const productID = parseInt(e.target.getAttribute('data-id'));
    const product = products.find((p) => p.id === productID);
    removeFromCart(product);
  }
});

function removeFromCart(product) {
  cart.pop(product);
  renderCart();
}
