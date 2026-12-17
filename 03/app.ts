let firstName: string = 'michal';
let age: number = 45;
let isStudent: boolean = true;
let empty: null = null;
let notDefined: undefined = undefined;


function getBasicTypes(): object {
  return {
    firstName,
    age,
    isStudent,
    empty,
    notDefined,
  };
}

console.log(getBasicTypes());