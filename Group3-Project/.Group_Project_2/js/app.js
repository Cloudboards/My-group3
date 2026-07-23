const Imgs = [ //Call the array of images
    "#pencil1Img",
    "#pencil2Img",
    "#pencil3Img",
    "#pencil4Img",
    "#pencil5Img",
    "#pencil6Img",
    "#pen1Img",
    "#pen2Img",
    "#pen3Img",
    "#pen4Img",
    "#pen5Img",
    "#pen6Img",
    "#pen7Img",
    "#pen8Img",
    "#pen9Img",
    "#pen10Img",
    "#pen11Img",
    "#pen12Img",
    "#padPaper1Img",
    "#padPaper2Img",
    "#padPaper3Img",
    "#padPaper4Img",
    "#padPaper5Img",
    "#padPaper6Img",
    "#notebook1Img",
    "#notebook2Img",
    "#notebook3Img",
    "#notebook4Img",
    "#notebook5Img",
    "#notebook6Img"
];

const ImgsLoader =[
    "./multiM/pencil/pencil1.jpg",
    "./multiM/pencil/pencil2.jpg",
    "./multiM/pencil/pencil3.jpg",
    "./multiM/pencil/pencil4.jpg",
    "./multiM/pencil/pencil5.jpg",
    "./multiM/pencil/pencil6.jpg",
    "./multiM/pen/pen1.jpg",
    "./multiM/pen/pen2.jpg",
    "./multiM/pen/pen3.jpg",
    "./multiM/pen/pen4.jpg",
    "./multiM/pen/pen5.jpg",
    "./multiM/pen/pen6.jpg",
    "./multiM/pen/pen7.jpg",
    "./multiM/pen/pen8.jpg",
    "./multiM/pen/pen9.jpg",
    "./multiM/pen/pen10.jpg",
    "./multiM/pen/pen11.jpg",
    "./multiM/pen/pen12.jpg",
    "./multiM/padPaper/padPaper1.jpg",
    "./multiM/padPaper/padPaper2.jpg",
    "./multiM/padPaper/padPaper3.jpg",
    "./multiM/padPaper/padPaper4.jpg",
    "./multiM/padPaper/padPaper5.jpg",
    "./multiM/padPaper/padPaper6.jpg",
    "./multiM/notebook/notebook1.jpg",
    "./multiM/notebook/notebook2.jpg",
    "./multiM/notebook/notebook3.jpg",
    "./multiM/notebook/notebook4.jpg",
    "./multiM/notebook/notebook5.jpg",
    "./multiM/notebook/notebook6.jpg"
]

const Names = [
    "#pencil1Name",
    "#pencil2Name",
    "#pencil3Name",
    "#pencil4Name",
    "#pencil5Name",
    "#pencil6Name",
    "#pen1Name",
    "#pen2Name",
    "#pen3Name",
    "#pen4Name",
    "#pen5Name",
    "#pen6Name",
    "#pen7Name",
    "#pen8Name",
    "#pen9Name",
    "#pen10Name",
    "#pen11Name",
    "#pen12Name",
    "#padPaper1Name",
    "#padPaper2Name",
    "#padPaper3Name",
    "#padPaper4Name",
    "#padPaper5Name",
    "#padPaper6Name",
    "#notebook1Name",
    "#notebook2Name",
    "#notebook3Name",
    "#notebook4Name",
    "#notebook5Name",    
    "#notebook6Name"
];

const Prices = [
    "#pencil1Price",
    "#pencil2Price",
    "#pencil3Price",
    "#pencil4Price",
    "#pencil5Price",
    "#pencil6Price",
    "#pen1Price",
    "#pen2Price",
    "#pen3Price",
    "#pen4Price",
    "#pen5Price",
    "#pen6Price",
    "#pen7Price",
    "#pen8Price",
    "#pen9Price",
    "#pen10Price",
    "#pen11Price",
    "#pen12Price",
    "#padPaper1Price",
    "#padPaper2Price",
    "#padPaper3Price",
    "#padPaper4Price",
    "#padPaper5Price",
    "#padPaper6Price",
    "#notebook1Price",
    "#notebook2Price",
    "#notebook3Price",
    "#notebook4Price",
    "#notebook5Price",    
    "#notebook6Price"
];

const ATC =[
    "#pencil1Add",
    "#pencil2Add",
    "#pencil3Add",
    "#pencil4Add",
    "#pencil5Add",
    "#pencil6Add",
    "#pen1Add",
    "#pen2Add",
    "#pen3Add",
    "#pen4Add",
    "#pen5Add",
    "#pen6Add",
    "#pen7Add",
    "#pen8Add",
    "#pen9Add",
    "#pen10Add",
    "#pen11Add",
    "#pen12Add",
    "#padPaper1Add",
    "#padPaper2Add",
    "#padPaper3Add",
    "#padPaper4Add",
    "#padPaper5Add",
    "#padPaper6Add",
    "#notebook1Add",
    "#notebook2Add",
    "#notebook3Add",
    "#notebook4Add",
    "#notebook5Add",
    "#notebook6Add"
]

//Get all the array elements
const imgs = document.querySelectorAll(Imgs);
const names = document.querySelectorAll(Names);
const prices = document.querySelectorAll(Prices);
const atcBtn = document.querySelectorAll(ATC);
const imgsLoader = document.querySelectorAll(ImgsLoader);

//Function to get the add to cart button transfer its data to the add to cart section
const getAddToCartBtn = (atcBtn) => {
    switch (atcBtn) {
        case "#pencil1Add":
            
            
    }


};

//Function to get the image src
const getImg = (imgs) => {
    return imgs.src;
}

//Function to get the name
const getName = (names) => {
    return names.innerText;
}

//Function to get the price
const getPrice = (prices) => {
    return prices.innerText;
}

console.log(prices.length - 1);


//Function to calculate discount
const calculateDiscount = (price, discountPercent) =>
    price - (price * (discountPercent / 100));

document.getElementById(`calcBtn`).addEventListener(`click`, () => {
    const price = parseFloat(document.getElementById(`priceInput`).value);
    const discount = parseFloat(document.getElementById(`discountInput`).value);
    const resultDisplay = document.getElementById(`discountResult`);

    if (isNaN(price) || isNaN(discount)) {
        resultDisplay.textContent = "Please enter valid numbers!";
        return;
    }

    const finalPrice = calculateDiscount(price, discount);
    resultDisplay.textContent = `Final Price: $${finalPrice.toFixed(2)}`;
});