function getStockData() {
    return {
        name: 'QtechAI',
        symbol: 'QTA',
        price: (Math.random()*3).toFixed(2), // return a number between 0 and 3 two decimal places
        time: new Date().toLocaleTimeString() // return a timestamp in this format hh/mm/ss
    }
}

export default getStockData