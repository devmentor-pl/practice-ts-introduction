"use strict";
let mathMarks = [2, 4, 4, 3, 5];
function addMark(mark) {
    mathMarks.push(mark);
}
function averageMarks(mathMarks) {
    const sum = mathMarks.reduce((sum, mark) => sum + mark, 0);
    return sum / mathMarks.length;
}
function index() {
    let arr = [0, 0, 0, 0, 0, 0, 0];
    for (let mark of mathMarks) {
        arr[mark]++;
    }
    return arr;
}
console.log(mathMarks);
console.log(averageMarks(mathMarks));
console.log(index());
