const enum Gender { m = 'mężczyzna', f = 'kobieta' }

let user: [firstName: string, lastName: string, age: number, gender: Gender] = ['michal', 'wasiak', 45, Gender.m];

function printUserInfo(
    user: [firstName: string, lastName: string, age: number, gender: Gender]
): string {
    const gender = user[3] === Gender.m ? 'mężczyzna' : 'kobieta';

    return `${user[0]} ${user[1]} - ${gender}, lat ${user[2]}`;
}


console.log(printUserInfo(user));