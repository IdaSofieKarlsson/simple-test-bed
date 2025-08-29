//1A) Missing comma + wrong property
const car = {
brand: "Volvo",
model: "XC60",
year: 2020
};

console.log(car.brand);

//1B) Wrong bracket
const point = { 
    x: 10, 
    y: 20 };
console.log(point.x);

//1C) Typo in property name
const user = {
name: "Mila",
email: "mila@mail.com"
};

//1D) Wrong property path
const profile = { contact: { email: "a@b.com" } };
console.log(profile.email);

//2A) Missing comma + wrong array access
const students = [
{ id: 1, name: "Sara" },
{ id: 2, name: "Lars" },
{ id: 3, name: "Emma" }
];
console.log(students.name);

//2B) Duplicate keys
const item = {
name: "Laptop",
price: 1200,
price: 1000
};
console.log(item.price);

//2C) Wrong type in nested object
const team = {
members: [
{ name: "Ana", skills: ["JS", "React"] },
{ name: "Bo", skills: "Node, SQL" }
]
};
console.log(team.members[1].skills[0]);

const settings = { darkMode: false };
if (settings.darkMode = true) {
console.log("Dark mode ON");
} else {
console.log("Dark mode OFF");
}
