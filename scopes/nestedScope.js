let a = 10;
//Nested Scope
function outer() {
  let b = 20;
  function inner() {
    let c = 30;
    console.log(a, b, c);
  }
  inner();
}
outer();

// JS looks for the var inside laxical (in their own) scope firstthen move to outer scopes
