"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//boolean
const isLoaded = true;
let isOpen;
//number
let init1 = 32;
let init2 = 100_000;
let init3 = 100;
let init4 = 1000;
//BVigInt
let bigInt = 10n;
//string
const firstName = 'Michal';
const lastName = 'Wasiak';
const fullName = firstName + lastName;
console.log(fullName);
//null
let time;
//undefined
let age;
//object
const user = { name: 'michal', age: 12 };
const stack = ['JS', 'React', 'TypeScript'];
//symbol
const symb1 = Symbol('label');
const symb2 = Symbol('label');
//array
const numbers = [1, 2, 3];
numbers.push(4);
console.log(numbers.filter(num => 3));
const technologies = ['js', 'php'];
technologies.push('react');
console.log(technologies.map(item => item.toUpperCase()));
//tuple
let distance = [30, 'km'];
//enum
var SizeIndex;
(function (SizeIndex) {
    SizeIndex[SizeIndex["Small"] = 0] = "Small";
    SizeIndex[SizeIndex["Medium"] = 1] = "Medium";
    SizeIndex[SizeIndex["Large"] = 2] = "Large";
})(SizeIndex || (SizeIndex = {}));
const tshirt1 = ['green', SizeIndex.Small];
console.log(tshirt1);
var SizeLabel;
(function (SizeLabel) {
    SizeLabel["Small"] = "s";
    SizeLabel["Medium"] = "m";
    SizeLabel["Large"] = "l";
})(SizeLabel || (SizeLabel = {}));
const tshirt2 = ['blue', SizeLabel.Small];
console.log(tshirt2);
var Unit;
(function (Unit) {
    Unit[Unit["B"] = 1] = "B";
    Unit[Unit["KB"] = 2] = "KB";
    Unit[Unit["MB"] = 3] = "MB";
})(Unit || (Unit = {}));
var SizeIndex2;
(function (SizeIndex2) {
    SizeIndex2[SizeIndex2["Small"] = 0] = "Small";
    SizeIndex2[SizeIndex2["Medium"] = 1] = "Medium";
    SizeIndex2[SizeIndex2["Large"] = 2] = "Large";
})(SizeIndex2 || (SizeIndex2 = {}));
const tshirt3 = ['blue', SizeIndex2.Small];
console.log(tshirt3);
//void
function fn1() { }
//any
let everything;
let number = 1;
let arr = [];
everything = true;
number = everything;
console.log(number);
arr = everything;
console.log(arr);
//unknown
let x;
x = '22';
x = 99;
//never
function showLog() {
    console.log('Very important message');
}
function throwError() {
    throw new Error('Err!');
}
throwError();
showLog();
//object
let student1;
student1 = 33;
student1 = 'mateusz';
student1 = { firstName: 'mateusz' };
let student2;
student2 = { firstName: 'michal' };
//# sourceMappingURL=app.js.map