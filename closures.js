// A Closure is a combination of functions bundled together with references to its surrounding state.
// Closures are created everytime a function is created, at function creation time.

/**
 *  Closures - In JavaScript, when we return a function from within another function ,
 * we are effactly returing a combination of function definition along with the functions scope.
 * This would let the function definition have an associated persistent menory which could hold
 *  on to live data between executions.
 * This combination of function and its 'scope chain' is called closure in JavaScript.
 *
 */

function outer() {
  let counter = 0;
  function inner() {
    counter++;
    console.log(counter);
  }
  //inner();
  return inner;
}

// outer();
// outer();
//output
// 1
// 1
const fn = outer();
fn();
fn();
//output
// 1
// 2
