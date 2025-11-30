function logAnswer(answer ,score) {
    console.log(`The answer is ${answer} of course! If you got that right, give yourself ${score} points.`);
}

console.log('What is the capital of Peru?');

setTimeout(logAnswer, 3000, 'Lima', 10)

// cancel timer
// const questionTimer = setTimeout(logAnswer, 3000, 'Lima', 10)

// document.getElementById('stop').addEventListener('click', function() {
//     clearTimeout(questionTimer)
//     console.log('Canceling...');
    
// })
