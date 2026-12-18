//your JS code here. If required.
const div = document.getElementById("output");
const promise1 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(array);
        }, 1000);
    })
}

const promise2 = (arr) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(arr);
        }, 2000);
    })
}; 

promise1().then((array) => {
    const arr = array.filter((elem) => elem % 2 === 0)
    return arr
}).then((append) => {
    div.innerHTML = `${append}`
    return promise2(append)
}).then((multiple) => {
    const mul = multiple.map((elem) => elem * 2)
    return mul
}).then((final) => {
    div.innerHTML =`${final}`
});
