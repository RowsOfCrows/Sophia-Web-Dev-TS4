document.addEventListener("DOMContentLoaded", function () {
    const products = [
        { name: "Sourdough", category: "Category: Bread" },
        { name: "Whole Wheat", category: "Category: Bread" },
        { name: "Rye Bread", category: "Category: Bread" },
        { name: "Croissant", category: "Category: Pastery" },
        { name: "Cinnamon Roll", category: "Category: Pastery" },
        { name: "Strudel", category: "Category: Pastery" },
        { name: "Chocolate Cake Slice", category: "Category: Cake" },
        { name: "Carrot Cake Slice", category: "Category: Cake" },
    ];

    const happymessages = [
        { message: "Will melt in your mouth!" },
        { message: "Is delicious!" },
        { message: "Makes your mouth water!" },
        { message: "Freshly baked happiness!" },
        { message: "Perfect with a cup of tea!" }
    ];

    let currentItem = -1;
    const output = document.getElementById("random-product");
    const outputcategory = document.getElementById("product-category");
    const outputhappymessage = document.getElementById("happy-message");

    function getRandomIndex(array) {
        return Math.floor(Math.random() * array.length);
    }

    function displayNewItem() {
        output.textContent = products[currentItem].name;
        outputcategory.textContent = products[currentItem].category;
        outputhappymessage.textContent = happymessages[getRandomIndex(happymessages)].message;
    }

    function nextItem() {
        currentItem = getRandomIndex(products);
        displayNewItem();
    }

    document.getElementById("next-button").addEventListener("click", nextItem);

    currentItem = getRandomIndex(products);
});