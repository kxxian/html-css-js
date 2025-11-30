function notifyUser(notifFn) {
    notifFn()
}

const emailNotif = () => {
    console.log('Email sent');
}

const smsNotif = () => {
    console.log('SMS sent');
    
}

notifyUser(emailNotif)
notifyUser(smsNotif)