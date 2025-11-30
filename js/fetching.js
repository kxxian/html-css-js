
fetch('https://apis.scrimba.com/dog.ceo/api/breeds/image/random')
    .then(response => {
        return response.json()
    })
    .then(data => {
        return console.log(data)
    })