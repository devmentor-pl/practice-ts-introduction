const enum Gender { m = 'male', f = 'female' }

let user: [firstName: string, lastName: string, age: number, gender: Gender] = ['michal', 'wasiak', 45, Gender.m];

function printUserInfo(
    user: [firstName: string, lastName: string, age: number, gender: Gender]
): string {
    return `${user[0]} ${user[1]} ${user[2]} ${user[3]}`;
}


console.log(printUserInfo(user));