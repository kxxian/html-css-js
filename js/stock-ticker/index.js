import getStockData from "./fakeStockAPI.js"

setInterval(function () {
    const stockData = getStockData()
    renderStockTicker(stockData)
    // console.log(stockData);
}, 1500)



let prevPrice = null

function renderStockTicker(stockData) {
    const stockDisplayName = document.getElementById('name')
    const stockDisplaySymbol = document.getElementById('symbol')
    const stockDisplayPrice = document.getElementById('price')
    const stockDisplayPriceIcon = document.getElementById('price-icon')
    const stockDisplayTime = document.getElementById('time')

    const {name, symbol ,price, time} = stockData

    const priceDirection = price > prevPrice ? 'up2.svg' : price < prevPrice ? 'down2.svg' : 'right2.svg'
    const priceIconElement = document.createElement('img')
    priceIconElement.src = `svg/${priceDirection}`
    priceIconElement.alt = 'Price direction icon'
    stockDisplayPriceIcon.innerHTML = ''
    stockDisplayPriceIcon.appendChild(priceIconElement)

    stockDisplayName.innerText = name
    stockDisplaySymbol.innerText = symbol
    stockDisplayPrice.innerText = price
    stockDisplayTime.innerText = time

    prevPrice = price
 }

 /* 
    app requirements: 
    - the app should display the name, symbol, and price of the stock, with a timestamp as per the screenshot.
    - the triangle compares the current stock price to its previous price. If the price has increased, it should be green triangle pointing up, if the price has decreased it should be a red triangle pointing down, and if there has has been no change it should be a grey triangle pointing to the right.
    - the price should update every 1.5 seconds.
*/


/*

    1. find a way to get fresh stock data every 1.5 seconds.
    2. call the renderStockTicker function with the fresh data.
    3. add logic to renderStockTicker to display the correct information
    ** you will need to write code here in index.js and in faceStockAPI.js **
*/
