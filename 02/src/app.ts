//boolean
const isLoaded = true;
let isOpen: boolean;

//number
let init1: number = 32;
let init2: number = 100_000;

let init3 = 100;
let init4 = 1000;

//BVigInt
let bigInt: bigint = 10n;

//string
const firstName: string = 'Michal';
const lastName: string = 'Wasiak'
const fullName: string = firstName + lastName

console.log(fullName)

//null
let time: number | null;

//undefined
let age: number | undefined;

//object
const user: object = { name: 'michal', age: 12 }
const stack: object = ['JS', 'React', 'TypeScript']

//symbol

const symb1: symbol = Symbol('label')
const symb2: symbol = Symbol('label')

//array
const numbers: Array<number> = [1, 2, 3];
numbers.push(4);
console.log(numbers.filter(num => 3));

const technologies: string[] = ['js', 'php']
technologies.push('react');
console.log(technologies.map(item => item.toUpperCase()));

//tuple
let distance: [number, string] = [30, 'km'];

//enum
enum SizeIndex { Small, Medium, Large }
const tshirt1: [color: string, size: SizeIndex] = ['green', SizeIndex.Small]
console.log(tshirt1)

enum SizeLabel { Small = 's', Medium = 'm', Large = 'l' }
const tshirt2: [color: string, size: SizeLabel] = ['blue', SizeLabel.Small]
console.log(tshirt2)

enum Unit { B = 1, KB, MB }

const enum SizeIndex2 { Small, Medium, Large }
const tshirt3: [color: string, size: SizeIndex2] = ['blue', SizeIndex2.Small]
console.log(tshirt3)

//void
function fn1(): void { }

//any
let everything: any;

let number = 1;
let arr: number[] = []

everything = true;
number = everything;
console.log(number);

arr = everything;
console.log(arr);

//unknown
let x: unknown;

x = '22';
x = 99;

//never
function showLog() {
    console.log('Very important message')
}

function throwError(): never {
    throw new Error('Err!')
}

throwError();
showLog();

//object
let student1: {};
student1 = 33;
student1 = 'mateusz';
student1 = { firstName: 'mateusz' };

let student2: object;
student2 = { firstName: 'michal' }