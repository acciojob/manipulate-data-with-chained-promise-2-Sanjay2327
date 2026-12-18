const div = document.getElementById("output");

const promise1 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([1, 2, 3, 4]);
        }, 3000);
    });
};

const promise2 = (arr) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const even = arr.filter((elem) => elem % 2 === 0);
            div.innerHTML = `${even}`;
            resolve(even);
        }, 1000);
    });
};

const promise3 = (arr) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const mul = arr.map((elem) => elem * 2);
            div.innerHTML = `${mul}`;
            resolve(mul);
        }, 2000);
    });
};

promise1()
    .then((data) => promise2(data))
    .then((data) => promise3(data));