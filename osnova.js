// Операторы нулевого слияния и присваивания
// 1 Задание
alert(undefined ?? NaN ?? null ?? "" ?? " ");
//В ответе выведет: NaN

//2 Задание
let city = null;
city ??= "Берлин";
city ??= null;
city ??= "Кёльн";
city ??= "Гамбург";
alert(city);

//Ответ будет: Берлин

//3 Задание
let num1 = 10,
    num2 = 20,
    result;
if (result === null || result === undefined) {
  if (num1 !== null && num1 !== undefined) {
    result = num1;
  } else {
    result = num2;
  }
}
//Ответ
//let num1 = 10,
//num2 = 20,
//result;
//result ??= num1 ?? num2;

// Цикл while and for

//1 Задание
let i = 3;
while (i) {
  alert( i-- );
}
//Ответ будет: 1

//2 Задание

//1
let i = 0;
while (++i < 5) alert( i );
//Ответ: выведет от 1 до 4
//2
let i = 0;
while (i++ < 5) alert( i );
//Ответ: выведет от 1 до 5

// 3 Задание

//1
for (let i = 0; i < 5; i++) alert( i );
//Ответ: от 0 до 4
//2
for (let i = 0; i < 5; ++i) alert( i );
// Ответ: от 0 до 4

//4 Задание
for (let i = 2; i <= 10; i++) {
  if (i % 2 == 0) {
    alert( i );
  }
}
// 5 Задание
let i1 = 0;
while (i1 < 3) {
  alert( `number ${i1}!` );
  i1++;
}

// 6 Задание

let num;
do {
  num = prompt("Введите число больше 100?", 0);
} while (num <= 100 && num);

// 7 Задание
let n = 10;
Situation:
for (let i = 2; i <= n; i++) {
  for (let j = 2; j < i; j++) {
    if (i % j == 0) continue Situation;
  }
  alert( i );
}