// ----------------------1
for (let i = 1; i <= 20; i++) {
  console.log(i);
}
// ----------------------2
for (let i = 20; i >= 1; i--) {
  console.log(i);
}
// ----------------------3
for (let i = 2; i <= 50; i += 2) {
  console.log(i);
}
// ----------------------4
let summ = 0;

for (let i = 0; i <= 100; i++) {
  summ += i;
}

console.log(summ);
// ----------------------5
for (let i = 1; i <= 10; i++) {
  console.log(i * i);
}
// ----------------------6
const num = 5;

for (let i = 1; i <= 10; i++) {
  console.log(num * i);
}
// ----------------------7
let summ_2 = 0;

for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    summ_2 += i;
  }
}
console.log(summ_2);
// ----------------------8
for (let i = 0; i <= 100; i += 5) {
  console.log(i);
}
// ----------------------9
let summ_3 = 0;

for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    summ_3++;
  }
}

console.log(summ_3 + " чисел делятся на 7");
// ----------------------10
const user = {
  name: "Nurr",
  age: 16,
  city: "Bishkek",
};
console.log(user);

user.age = 18;

console.log(user);

user.phone = "Apple";

console.log(user);

delete user.city;

console.log(user);

console.log("email" in user);

for (const key in user) {
  console.log(key);
}

for (const value of Object.values(user)) {
  console.log(value);
}

const count = Object.keys(user).length;

console.log(count);

// ----------------------11

const arr = [5, 10, 24, 35, 45];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

let summ_4 = 0;

for (let i = 0; i < arr.length; i++) {
  summ_4 += arr[i];
}

console.log(summ_4);

let max = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= max) {
    max = arr[i];
  }
}

console.log(max);

let min = arr[0];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < min) {
    min = arr[i];
  }
}

console.log(min);

console.log(arr.length);

let summ_5 = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    summ_5 += arr[i];
  }
}

console.log(summ_5);

let summ_6 = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < 0) {
    summ_6++;
  }
}

console.log(summ_6);

let summ_7 = 1;

for (let i = 0; i < arr.length; i++) {
  summ_7 *= arr[i];
}

console.log(summ_7);

let maxIndex = 0;
let maxsumm = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= maxsumm) {
    maxsumm = arr[i];
    maxIndex = i;
  }
}

console.log(maxIndex);

let minIndex = 0;
let minsumm = arr[0];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < minsumm) {
    minsumm = arr[i];
    minIndex = i;
  }
}

console.log(minIndex);

let found = false;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 10) {
    found = true;
  }
}
console.log(found);

let score = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 7) {
    score++;
  }
}

console.log(score);

let score_2 = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 0) {
    score_2 = arr[i];
  }
}

console.log(score_2);

let score_3 = 0;

for (let i = 0; i < arr.length; i++) {
  score_3 += arr[i];
}
score_3 /= arr.length;

console.log(score_3);
