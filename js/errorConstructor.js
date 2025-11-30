function checkUsername(userName) {

    if (userName) {
        console.log(userName);

    } else {
        console.log(new Error('No username provided'));
        // throw new Error('No username provided') // will stop the execution
        
    }
}

checkUsername()