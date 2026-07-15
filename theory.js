//создается с помощью конструктора Promise который принимает функцию с 2 аргументами
//resolve & reject которые используются для указания операция завершилось успешно или с ошибкой

const myPromise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve('Операция завершена успешно!');
    } else {
        reject('ERROR');
    }
});

//НА ПРИМЕРЕ ПИЦЦЫ
const zakaz = new Promise((resolve, reject) => {
    // тут что-то долгое, например запрос
    const pizzaGotova = true;

    if (pizzaGotova) {
        resolve("Пицца приехала 🍕");
    } else {
        reject("Всё сгорело 🔥");
    }
});

//.then()
// .then() — это то, что выполнится, когда Promise завершится успешно (resolve).

const promise = new Promise((resolve, reject) => {
    resolve("Готово!");
});

promise.then((result) => {
    console.log(result); // "Готово!"
});