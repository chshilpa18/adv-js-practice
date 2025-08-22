//  currying is a process in function programming in which we transform
//  a function with multiple arguments into a sequence of 'nesting' functions
// that take one argument at a time.

function sum(a, b, c) {
  return a + b + c;
}

console.log(sum(1, 2, 3));

//sum(a, b, c)  - sum(a)(b)(c)

function curry(fn) {
  return function (a) {
    return function (b) {
      return function (c) {
        return fn(a, b, c);
      };
    };
  };
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3));

const add1 = curriedSum(1);
const add2 = add1(2);
add3 = add2(3);

console.log(add3);
