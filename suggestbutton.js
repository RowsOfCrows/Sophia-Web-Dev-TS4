document.addEventListener("DOMContentLoaded", function () {
    const products = [
        { name: "Sourdough", category: "Catagory: Bread" },
        { name: "Whole Wheat", category: "Catagory: Bread" },
        { name: "Rye Bread", category: "Catagory: Bread" },
        { name: "Croissant", category: "Catagory: Pastery" },
        { name: "Cinnamon Roll", category: "Catagory: Pastery" },
        { name: "Strudel", category: "Catagory: Pastery" },
        { name: "Chocolate Cake Slice", category: "Catagory: Cake" },
        { name: "Carrot Cake Slice", category: "Catagory: Cake" },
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
    const outputcatagory = document.getElementById("product-catagory");
    const outputhappymessage = document.getElementById("happy-message");

    function getRandomIndex(array) {
        return Math.floor(Math.random() * array.length);
    }

    function displayNewItem() {
        output.textContent = products[currentItem].name;
        outputcatagory.textContent = products[currentItem].category;
        outputhappymessage.textContent = happymessages[getRandomIndex(happymessages)].message;
    }

    function nextItem() {
        currentItem = getRandomIndex(products);
        displayNewItem();
    }

    document.getElementById("next-button").addEventListener("click", nextItem);

    currentItem = getRandomIndex(products);
});