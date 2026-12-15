"use strict";
let user = ['michal', 'wasiak', 45, "male" /* Gender.m */];
function printUserInfo(user) {
    return `${user[0]} ${user[1]} ${user[2]} ${user[3]}`;
}
console.log(printUserInfo(user));
