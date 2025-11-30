let currentTicketNumber = 0

function getTicketNumber() {
    return ++currentTicketNumber
}

// simulating guest arriving and receiving ticket numbers 
console.log(`Guest 1, your ticket number is: ${getTicketNumber()}`);
console.log(`Guest 2, your ticket number is: ${getTicketNumber()}`);
console.log(`Guest 3, your ticket number is: ${getTicketNumber()}`);
