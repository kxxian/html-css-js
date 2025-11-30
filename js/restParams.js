function setPermissionLevel(permissionLevel, ...names) {
    names.forEach((name) => {
        console.log(`${name} has now ${permissionLevel} access.`);
    })

    // console.log(`${name2} has now ${permissionLevel} access.`);
    // console.log(`${name3} has now ${permissionLevel} access.`);
}

setPermissionLevel('admin', 'Dave', 'Sally', 'Mike')