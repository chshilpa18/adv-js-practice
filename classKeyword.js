// How to write prototypal inheritance using classes

class Person {
  //constructor
  constructor(fName, lName) {
    this.fName = fName;
    this.lName = lName;
  }

  // prototype function
  getFullName() {
    return this.fName + " " + this.lName;
  }
}

const classPerson1 = new Person("Bruce", "Wayne");
const classPerson2 = new Person("Bruce", "Wayne");

class Superhero extends Person {
  constructor(fName, lName) {
    super(fName, lName);
    this.isSuperHero = true;
  }

  fightsCrimes() {
    console.log("Fighting Crime");
  }
}

const batman = new Superhero("Diana", "Wayne");

console.log(batman.getFullName());
