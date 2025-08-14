function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const person = { name: "Thanh", age: 19 };
const job = { title: "Developer", salary: 10000000 };

const combined = mergeObjects(person, job);

console.log(combined);
