let arr = ["Apple", "Banana", "Kiwi"];

for (let fruits in arr) {
    console.log(arr[fruits]);
}

function random () {
    return Math.ceil(Math.random() * 6);
}

function rollDice (userNum = random()) {
    console.log(userNum)
}

rollDice(5)
