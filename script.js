const USERS = [
{ id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
{ id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
{ id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
{ id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

function getActiveUsers(users){
    return console.log(users);
};

function getUserNames(users){
    for(let i = 0; i < users.length; i++){
        console.log(users[i].name);
    }
};

function findUserById(users, id){
    for(let i = 0; i < users.length; i++){
        if(users[i].id = id){
            return users[i];
        }
    }
    return null;
};

function getUsersStatistics(users){
    let total = 0;
    let active = 0;
    let inactive = 0;

    for(let i = 0; i < users.length; i++){
        if(users[i].name != null){
            total++;
            if(users[i].isActive){
                active++;
            }
            else{
                inactive++;
            }
        }
    }
    return {total, active, inactive};
};

function getAverageAge(users){
    let temp = 0;

    for(let i = 0; i < users.length; i++){
        temp += users[i].age;
    }

    return temp / users.length;
};

function groupUsersByCity(users, city){
    let groupedUsers = [];

    for(let i = 0; i < users.length; i++){
        if(users[i].city == city){
            groupedUsers.push(users[i]);
        }
    }

    return groupedUsers;
}




console.log("function 1");
getActiveUsers(USERS);

console.log("\n\nfunction 2");
getUserNames(USERS);

console.log("\n\nfunction 3");
console.log(findUserById(USERS, 2));

console.log("\n\nfunction 4");
console.log(getUsersStatistics(USERS));

console.log("\n\nfunction 5");
console.log(getAverageAge(USERS));

console.log("\n\nfunction 6");
console.log(groupUsersByCity(USERS, "Moscow"));