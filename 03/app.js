"use strict";
let firstName = 'michal';
let age = 45;
let isStudent = true;
let empty = null;
let notDefined = undefined;
function getBasicTypes() {
    return {
        firstName,
        age,
        isStudent,
        empty,
        notDefined,
    };
}
console.log(getBasicTypes());
