import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div> Typescript </div>
`
function house(address: string | number) {
  console.log(address);
}
const myHouse = '1234 East 4';
house(myHouse);



interface Animal {
  species: string,
  gender: string
}

function HelloPet(animal: Animal): string {
  return `Hello ${animal.species}. You are ${animal.gender} `
}

const dog = { species: 'Dog', gender: 'Male' };
const helloDog = HelloPet(dog);
console.log(helloDog);


class President {
  first: string;
  last: string;
  electedYear: number | string;

  constructor(first: string, last: string, electedYear: number | string) {
    this.first = first;
    this.last = last;
    this.electedYear = electedYear;
  }
}
const Trump = new President('Donald', 'Trump', 2024);
console.log(Trump);