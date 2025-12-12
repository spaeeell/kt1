let temp = 25;
let weather = "clear";
let after;

if (temp >= 25 && weather === "clear") {
    after = "golf";
} else if ((temp >= 10 && temp <= 24) || weather === "cloudy") {
    after = "bowling";
} else {
    after = "hiking";
}

console.log(after);
