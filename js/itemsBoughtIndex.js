import itemsBoughtArr from "./itemsBoughtArr.js";

function calculateTotalCost(itemsBoughtArr) {
    const total = itemsBoughtArr.reduce((total, currentItem) => {
        return total + currentItem.priceUSD
    }, 0)

    return total
}

console.log(calculateTotalCost(itemsBoughtArr));