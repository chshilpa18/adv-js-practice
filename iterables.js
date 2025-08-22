/**
 * An object which implements the iterable protocole is called and iterable.
 * For an object to be an iterable, it much implement a method at the key[symbol.iterator]
 *
 * That method should not accept any argument and should return an object which conforms to the iterator protocle
 * The iterator protocol decides whether an object is an iterator.
 *
 * The object must have a next() methos that returns an object with 2 properties -
 *  value - which is the current element
 * done - which is the boolean value that is true when all elements are iterated.
 */

const obj = {
  [Symbol.iterator]: function () {
    let step = 0;
    const iterator = {
      next: function () {
        step++;
        if (step == 1) {
          return { value: "Hello", done: false };
        } else if (step == 2) {
          return { value: "World", done: false };
        }
        return { value: undefined, done: true };
      },
    };
    return iterator;
  },
};

for (const word of obj) {
  console.log(word);
}

// generator fn can stop midway and then start from where it stopped - it can pause the execution
function* generatorFunction() {
  yield "Hello";
  yield "World";
}

const generatorObj = generatorFunction(); // it returns a generator object which is an iterable

for (const word of generatorObj) {
  console.log(word);
}
