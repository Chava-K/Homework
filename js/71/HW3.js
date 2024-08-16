//counter1
for (let x = 0; x < 10; x++) {
    window.app.counter.increment();
}
//counter 2
const Counter1 = window.app.counter2.createCounter();
for (let x = 0; x < 5; x++) {
    Counter1.increment();
}
//counter 3
const Counter2 = window.app.counter2.createCounter();
for (let x = 0; x < 15; x++) {
    Counter2.increment();
}
console.log(window.app.counter.getCount());
console.log(Counter1.getCount());
console.log(Counter2.getCount());