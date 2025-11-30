const playerGuess = 5
const correctAnswer = 6

const message = playerGuess > correctAnswer ? 'Too High!'
        : playerGuess < correctAnswer ? 'Too Low!'
            : 'Exactly Right!'

console.log(message);
