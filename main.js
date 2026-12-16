

// дз 4


const rock = document.querySelector("#rock");
const scissors = document.querySelector("#scissors");
const paper = document.querySelector("#paper");
const reset = document.querySelector("#reset");

const playerText = document.querySelector("#player");
const computerText = document.querySelector("#computer");
const result = document.querySelector("#result");
const scoreText = document.querySelector("#score");
const roundsText = document.querySelector("#rounds");
const history = document.querySelector("#history");

let choices = ["Камень", "Ножницы", "Бумага"];

let playerScore = 0;
let computerScore = 0;
let rounds = 0;

function play(playerChoice) {

    let random = Math.floor(Math.random() * choices.length);
    let computerChoice = choices[random];

    playerText.textContent = "Твой выбор: " + playerChoice;
    computerText.textContent = "Выбор компьютера: " + computerChoice;

    let roundResult = "";

    if (playerChoice === computerChoice) {

        roundResult = "Ничья!";
        result.className = "draw";

    } else if (
        (playerChoice === "Камень" && computerChoice === "Ножницы") ||
        (playerChoice === "Ножницы" && computerChoice === "Бумага") ||
        (playerChoice === "Бумага" && computerChoice === "Камень")
    ) {

        roundResult = "Ты победил!";
        playerScore++;
        result.className = "win";

    } else {

        roundResult = "Компьютер победил!";
        computerScore++;
        result.className = "lose";
    }

    result.textContent = roundResult;

    rounds++;

    scoreText.textContent = "Счёт: " + playerScore + " : " + computerScore;
    roundsText.textContent = "Сыграно раундов: " + rounds;

    let li = document.createElement("li");

    li.textContent = "Раунд " + rounds + ": " +
        playerChoice + " против " + computerChoice +
        " — " + roundResult;

    history.append(li);

    if (playerScore === 5) {

        result.textContent = "Ты выиграл всю игру!";
        result.classList.add("win");

        rock.disabled = true;
        scissors.disabled = true;
        paper.disabled = true;

    } else if (computerScore === 5) {

        result.textContent = "Компьютер выиграл всю игру!";
        result.classList.add("lose");

        rock.disabled = true;
        scissors.disabled = true;
        paper.disabled = true;
    }
}

rock.addEventListener("click", () => {
    play("Камень");
});

scissors.addEventListener("click", () => {
    play("Ножницы");
});

paper.addEventListener("click", () => {
    play("Бумага");
});

reset.addEventListener("click", () => {

    playerScore = 0;
    computerScore = 0;
    rounds = 0;

    playerText.textContent = "Твой выбор:";
    computerText.textContent = "Выбор компьютера:";
    result.textContent = "Результат игры";

    scoreText.textContent = "Счёт: 0 : 0";
    roundsText.textContent = "Сыграно раундов: 0";

    history.textContent = "";

    result.classList.remove("win", "lose", "draw");

    rock.disabled = false;
    scissors.disabled = false;
    paper.disabled = false;
});



// кр 1 м3



// const nameInput = document.querySelector("#name");
// const priceInput = document.querySelector("#price");
// const add = document.querySelector("#add");
// const clear = document.querySelector("#clear");
// const list = document.querySelector("#list");
// const count = document.querySelector("#count");
// const total = document.querySelector("#total");
// const message = document.querySelector("#message");

// let prices = [];


// add.addEventListener("click", () => {

//     let name = nameInput.value.trim();
//     let price = Number(priceInput.value);

    
//     if (name === "" || priceInput.value.trim() === "" || isNaN(price) || price <= 0) {
//         message.textContent = "Введите корректные данные";
//         message.classList.remove("success");
//         return;
//     }

//     prices.push(price);

    
//     let li = document.createElement("li");
//     li.textContent = name + " — " + price.toFixed(2) + " сом";
//     list.append(li);

//     nameInput.value = "";
//     priceInput.value = "";

    
//     let sum = 0;

//     for (let i = 0; i < prices.length; i++) {
//         sum = sum + prices[i];
//     }

    
//     count.textContent = "Количество товаров: " + prices.length;
//     total.textContent = "Общая стоимость: " + sum.toFixed(2) + " сом";

    
//     if (sum >= 5000) {

//         let discount = sum * 0.1;
//         let finalPrice = sum - discount;

//         message.textContent = "Скидка 10%! Итоговая стоимость: " + finalPrice.toFixed(2) + " сом";
//         message.classList.add("success");

//     } else {
//         message.textContent = "Скидка 10% действует от 5000 сом";
//         message.classList.remove("success");
//     }
// });


// clear.addEventListener("click", () => {

//     prices = [];

//     list.textContent = "";
//     count.textContent = "Количество товаров: 0";
//     total.textContent = "Общая стоимость: 0.00 сом";
//     message.textContent = "";

//     message.classList.remove("success");

//     nameInput.value = "";
//     priceInput.value = "";
// });





// урок 4

// числа методы

// let age = prompt("Введите ваш возраст");
// console.log(typeof age);

// console.log(Number("340d"));
// console.log(parseInt("3.14"));
// console.log(parseFloat("3.14dsadsa"));
// console.log(typeof 2);
// console.log(isNaN("12w"));
// console.log(parseFloat((3,1415926535897932384626433832795).toFixed(3)));


// массы

// console.log(Math.PI);
// console.log(Math.E);
// console.log(Math.floor(4.9));
// console.log(Math.ceil(4.1));
// console.log(Math.round(4.4));
// console.log(Math.trunc(-4.5));
// console.log(Math.abs(-7));
// console.log(Math.sqrt(144));
// console.log(12 ** 2);
// console.log(Math.pow(12, 2));
// console.log(Math.max(1, 2, 3, 4, 2, 1, 4, 6, 8, 9));
// console.log(Math.min(1, 2, 3, 4, 2, 1, 4, 6, 8, 9));
// console.log(Math.random());
// function randomInt(min, max) {
//   return Math.floor(Math.random() * (max - min + 1) + min);
// }
// console.log(randomInt(1, 100));


// методы строк

// console.log("привет".toUpperCase());
// console.log("ПРИВЕТ".toLowerCase());
// console.log("приветр".lastIndexOf("р"));
// console.log("JavaScript".slice(0, 4));
// console.log("JavaScript".slice(-6));
// console.log("     test.  @gmail.com   ".trim());
// console.log("JavaScript 1 JavaScript".replace("JavaScript", "JS"));
// console.log("яблоко, банан, киви".split(""));









