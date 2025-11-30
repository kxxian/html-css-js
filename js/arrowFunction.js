const speedWarning = (limit, speed) => {

    if(speed > limit) {
        return `The speed limit is ${limit} mph!, you current speed is ${speed} mph.`
    } else {
        return `You're current speed is ${speed} mph.`
    }
}

console.log(speedWarning(80, 85));