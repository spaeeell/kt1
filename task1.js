let price = 10000;
let range = "day";
let time = "";

if (range === "month") {
    time = "месяц";
} else if (range === "day") {
    time = "день";
} else if (range === "week") {
    time = "неделя";
}

console.log(price + " Р в " + time);
