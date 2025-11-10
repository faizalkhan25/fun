 // Sample product data
const products = [
    {
        id: 1,
        name: "Product 1",
        price: 19.99,
        image: "images/product1.jpg",
    },
    {
        id: 2,
        name: "Product 2",
        price: 29.99,
        image: "images/product2.jpg",
    },
    {
        id: 3,
        name: "Product 3",
        price: 39.99,
        image: "images/product3.jpg",
    },
];

let cart = [];

// Function to render products
function renderProducts() {
    const productList = document.querySelector(".product-list");
    productList.innerHTML = "cart"; 

    products.forEach((product) => {
        const productItem = document.createElement("div");
        productItem.classList.add("product-item");

        productItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        productList.appendChild(productItem);
    });
}

// Function to add a product to the cart
function addToCart(productId) {
    const product = products.find((p) => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
    }
}

// Function to update the cart count
function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    cartCount.textContent = cart.length;
}

// Initialize the page
function init() {
    renderProducts();
    updateCartCount();
}

// Run the init function when the page loads
window.onload = init;


/*var gourikhan = document.getElementById("section-p");

function hideMenu(){

    gourikhan.style.display = "flex";
    console.log('section-p1');
    };*/
    document.addEventListener('DOMContentLoaded', function() {
  const toggleButton = document.getElementById('toggleButton');
  const myElement = document.getElementById('section-p');
  const forewar = document.getElementById('forewar');
  const body = document.querySelector('body');

  toggleButton.addEventListener('click', function() {
    
    // Toggle the display property of the element
    if (myElement.style.display === '' || myElement.style.display === 'none') {
      myElement.style.display = 'flex'; // Or 'flex', 'grid', etc., depending on desired layout
      toggleButton.textContent = 'Close Now';
      forewar.style.marginTop = '100px'; // Hide the forewar section
      forewar.scrollIntoView({ behavior: 'smooth' });
    } else {
      myElement.style.display = 'none';
      toggleButton.textContent = 'Open Now';
      forewar.style.marginTop = '0px'; // Show the forewar section
        body.scrollIntoView({ behavior: 'smooth' });
    }
    //forewar.scrollIntoView({ behavior: 'smooth' });
  });
});



