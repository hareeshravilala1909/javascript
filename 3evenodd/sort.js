let num = [9, 8, 6, 5, 2, 4, 1, 10];

console.log(num);

num.sort(
    (a, b) => {
    if (a % 2 != b % 2) {
        return a % 2 == 0 ? -1 : 1;
    } else {
        return a > b ? 1 : -1;
    }
});

console.log(num);