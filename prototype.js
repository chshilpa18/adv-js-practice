/**
 *
 */

function Person(fname, lname) {
  this.fname = fname;
  this.lname = lname;
}

const person1 = new Person("Bruce", "Wayne");

const person2 = new Person("Clark", "Kent");

// person1.getFullName = function () {
//   return this.fname + " " + this.lname;
// };

// console.log(person1.getFullName());
// console.log(person2.getFullName());

// In Javascript every function has a property called 'prototype' that points to an object
// To apply a function to all instances of an object - we use prototype
// One use of 'prototype' is to share methods and properties across instances.

Person.prototype.getFullName = function () {
  return this.fname + " " + this.lname;
};

console.log(person1.getFullName());
console.log(person2.getFullName());

// Other use is 'Inheritance'.
// In JS inheritance is supported through the concept of prototypes and
// its refered to as prototypal inheritance.

function Superhero(fname, lname) {
  // Person function should be invoked using 'this' keyword pointing to 'this' object from Superhero function
  // to inherit fname and lname property by Superhero from Person
  Person.call(this, fname, lname);
  this.isSuperHero = true;
}

Superhero.prototype.fightCrime = function () {
  console.log("Fight Crime");
};
// To inherit the getFullName() method from Person - we are going to use Object.create() which is a method
// that will delegate to another object on failed lookups.
// What this does is when you try to access batman.getFullName(), JS checks the prototype object of Superhero.
// It doesn't find it. However it sees that the Superhero protptype object has a chain to Person.prototype created
// because of the Object.create() method. It checks to see if Person.prototype has a getFullName() method.
// It does and it will execute that method.
Superhero.prototype = Object.create(Person.prototype);

const batman = new Superhero("Diana", "Wayne");

// We have to ensure that Superhero constructor points to Superhero by doing below. Otherwise JS thinks that
// Superhero is created from Person.
Superhero.prototype.constructor = Superhero;

console.log(batman.getFullName());
