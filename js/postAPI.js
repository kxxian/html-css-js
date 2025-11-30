try {
    const response = await fetch('https://apis.scrimba.com/jsonplaceholder/posts', {
        method: 'POST',
        body: JSON.stringify({

            title: 'Holiday Nightmares',
            body: 'When I was a young boy...',
            userId: 1,
        }),
        headers: {
            'Content-Type': 'application/json'
        },
    })
    if (!response.ok) {
        throw new Error('There is a problem with the API')
    }
    const data = await response.json()
    console.log(data)
} catch (error) {
    console.log(error)
} finally {
    console.log('Operation completed.')
}