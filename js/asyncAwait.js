// async function getSuggestion() {
//     const response = await fetch('https://apis.scrimba.com/bored/api/activity')
//     const data = await response.json()
//     console.log(data)
// }

// getSuggestion()

try {
   const response = await fetch('https://apis.scrimba.com/dog.ceo/api/breeds/image/random')
   if(!response.ok) {
        throw new Error('There was a problem with the API')
   }
   const data = await response.json()
   console.log(data)
} catch (error) {
    console.log(error)
} finally {
    console.log('Operation completed.')
}