# AI Developer Test Submission

This project is a simple e-commerce product catalog viewer with an AI-powered recommendation feature, built to fulfill the requirements of the Dredsoft Labs AI Developer Test.

## How to Run the App

1.  Clone this repository to your local machine.
2.  Open the project folder.
3.  Because this is a simple HTML, CSS, and JavaScript project, there are no dependencies to install. You can simply open the `index.html` file in your web browser (like Chrome or Firefox) to run the application.

## AI Feature Implemented

I chose **Option C – Recommendation System**.

The AI feature is a rule-based recommendation engine. When a user clicks on a product, the application displays 3-5 other products from the **same category** under a "You Might Also Like" section. This enhances user decision-making by suggesting relevant items based on their demonstrated interest.

## Tools & Libraries Used

* **HTML5**
* **CSS3** (with Flexbox for layout)
* **Vanilla JavaScript (ES6)**
* **No external libraries or frameworks were used** to keep the solution lightweight and focused on the core logic.

## Notable Assumptions

* The product data is static and loaded from a local `products.json` file, as permitted.
* The "AI" recommendation logic is intentionally rule-based for simplicity and speed of implementation, as the prompt allowed for this approach.
* User interaction is defined as a "click" on a product card, which triggers the recommendation display.