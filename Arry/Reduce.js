
const Arry = [
    { type: "fruits", value: "orange" },
    { type: "fruits", value: "apple" },
    { type: "veg", value: "cucumber" },
    { type: "non veg", value: "chicken"}
];

function groupbytype(collection) {
    const res = {};

    for (const item of collection) {
        const type = item.type;

        if (!res[type]) {
            res[type] = [];
        }

        res[type].push(item);
    }

    return [res];
}

console.dir(groupbytype(Arry), { depth: null });