//1
function getUserData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                name: "Anastasiya",
                age: 30,
                city: "Toulon"
            });
        }, 2000);
    });
}

getUserData()
    .then((user) => {
        console.log("Данные получены:", user);
        return user.name;
    })
    .then((name) => {
        console.log("Имя пользователя:", name);
        return name.toUpperCase();
    })
    .then((upperName) => {
        console.log("Имя заглавными буквами:", upperName);
    })
    .catch((error) => {
        console.log("Ошибка:", error);
    })
    .finally(() => {
        console.log("Готово");
    });

//2
function getDataA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Данные A получены");
        }, 3000);
    });
}

function getDataB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Данные B получены");
        }, 5000);
    });
}

Promise.all([getDataA(), getDataB()])
    .then((results) => {
        console.log("Оба промиса завершились:", results);
        // results[0] — результат getDataA()
        // results[1] — результат getDataB()
    })
    .catch((error) => {
        console.log("Хотя бы один упал:", error);
    });

//3

function getDataX() {
    return new Promise((resolve, reject) => {
        const время = Math.random() * 4000 + 1000; // случайное число от 1000 до 5000 мс
        setTimeout(() => {
            resolve(`Данные X получены за ${Math.round(время)} мс`);
        }, время);
    });
}

function getDataY() {
    return new Promise((resolve, reject) => {
        const время = Math.random() * 4000 + 1000; // случайное число от 1000 до 5000 мс
        setTimeout(() => {
            resolve(`Данные Y получены за ${Math.round(время)} мс`);
        }, время);
    });
}

Promise.race([getDataX(), getDataY()])
    .then((result) => {
        console.log("Первый пришёл:", result);
    })
    .catch((error) => {
        console.log("Ошибка:", error);
    });