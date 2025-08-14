"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const person = { name: "Thanh", age: 19 };
const job = { title: "Developer", salary: 10000000 };
const combined = mergeObjects(person, job);
console.log(combined);
//# sourceMappingURL=bai4.js.map