// Wait for the HTML document to be fully loaded and parsed before running the script.
document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Element Selection ---
    // Get references to the HTML elements we will be interacting with.
    const productList = document.getElementById('product-list');
    const filterButtons = document.querySelectorAll('.filters button');
    const recommendationsSection = document.getElementById('recommendations-section');
    const recommendationList = document.getElementById('recommendation-list');

    // --- State Management ---
    // This array will hold all the product data once it's fetched from the JSON file.
    let allProducts = [];

    // --- Data Fetching ---
    // Fetch the product data from the local JSON file.
    fetch('products.json')
        .then(response => {
            // Check if the network response is successful.
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            // Parse the JSON data from the response body.
            return response.json();
        })
        .then(data => {
            // Store the fetched data in our 'allProducts' array.
            allProducts = data;
            // Initially display all products on the page.
            displayProducts(allProducts);
        })
        .catch(error => {
            // Log any errors that occur during the fetch operation.
            console.error("Could not fetch products:", error);
            productList.innerHTML = "<p>Sorry, we couldn't load the products. Please try again later.</p>";
        });

    /**
     * Renders a list of products to the page.
     * @param {Array<Object>} productsToDisplay - An array of product objects to display.
     */
    function displayProducts(productsToDisplay) {
        // Clear any existing content from the product list to prevent duplicates.
        productList.innerHTML = '';

        // Loop through each product in the provided array.
        productsToDisplay.forEach(product => {
            // Create a new 'div' element for the product card.
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            // Set an attribute to easily identify the product by its ID.
            productCard.dataset.productId = product.id;

            // Populate the card with product information using a template literal.
            productCard.innerHTML = `
                <h3 class="product-name">${product.name}</h3>
                <p class="product-category"><strong>Category:</strong> ${product.category}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-rating"><strong>Rating:</strong> ${product.rating} / 5</p>
                <p class="product-description">${product.description}</p>
            `;

            // --- Event Listener for Recommendations ---
            // Add a click event listener to this card. When clicked, it will trigger the recommendation logic.
            productCard.addEventListener('click', () => {
                showRecommendations(product);
                // Scroll to the recommendations section for a better user experience.
                recommendationsSection.scrollIntoView({ behavior: 'smooth' });
            });

            // Add the newly created product card to the product list container.
            productList.appendChild(productCard);
        });
    }

    /**
     * Implements the "AI" feature: a rule-based recommendation system.
     * It finds and displays other products from the same category.
     * @param {Object} selectedProduct - The product object that the user clicked on.
     */
    function showRecommendations(selectedProduct) {
        // --- Recommendation Logic ---
        // Filter the 'allProducts' array to find products that:
        // 1. Are in the same category as the selected product.
        // 2. Are NOT the selected product itself (by comparing IDs).
        const recommendations = allProducts.filter(product =>
            product.category === selectedProduct.category && product.id !== selectedProduct.id
        );

        // Take the first 3 items from the filtered list for our recommendations.
        const top3Recommendations = recommendations.slice(0, 3);

        // Clear any previous recommendations from the list.
        recommendationList.innerHTML = '';

        // If we found at least one recommendation, display the section.
        if (top3Recommendations.length > 0) {
            // Loop through the recommended products.
            top3Recommendations.forEach(product => {
                const recommendationCard = document.createElement('div');
                recommendationCard.className = 'product-card'; // Reuse the same styling
                recommendationCard.innerHTML = `
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <p class="product-rating"><strong>Rating:</strong> ${product.rating} / 5</p>
                `;
                // Add a click listener to the recommendation card as well, allowing for chained discoveries.
                recommendationCard.addEventListener('click', () => {
                    showRecommendations(product);
                    recommendationsSection.scrollIntoView({ behavior: 'smooth' });
                });
                recommendationList.appendChild(recommendationCard);
            });
            // Make the entire recommendations section visible.
            recommendationsSection.style.display = 'block';
        } else {
            // If no recommendations are found, keep the section hidden.
            recommendationsSection.style.display = 'none';
        }
    }

    // --- Event Listeners for Filtering ---
    // Add a click event listener to each of the filter buttons.
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Get the category to filter by from the button's 'data-category' attribute.
            const category = button.dataset.category;

            // When filtering, always hide the recommendations section to avoid confusion.
            recommendationsSection.style.display = 'none';

            // If the 'All' button is clicked, display all products.
            if (category === 'All') {
                displayProducts(allProducts);
            } else {
                // Otherwise, filter the 'allProducts' array to get only the products of the selected category.
                const filteredProducts = allProducts.filter(p => p.category === category);
                displayProducts(filteredProducts);
            }
        });
    });
});
