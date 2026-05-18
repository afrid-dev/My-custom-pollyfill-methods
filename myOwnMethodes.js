
// !1. polyfill of custom forEach
Array.prototype.myForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this);
  }
};

[1, 2, 3, 4, 5].myForEach((element) => {
  console.log(element);
});


// !2. polyfill of custom map

Array.prototype.myMap = function (callback) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    let transfarValues = callback(this[i], i, this);
    result.push(transfarValues);
  }
  return result;
};

console.log([1, 2, 3, 4, 5].myMap((element) => element * 3));


// !3. polyfill of custom reduce

Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;

  if (arguments.length < 2) {
    accumulator = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }
  return accumulator;
};

console.log(
  [1, 2, 3, 4, 5].myReduce((acc, element) => {
    let sum = acc + element;
    return sum;
  }, 0),
);


// !4. polyfill of custom filter

Array.prototype.myfilter = function (callback) {
  let myFilterArray = [];

  for (let i = 0; i < this.length; i++) {
    let shouldKeep = callback( this[i], i, this);
    if (shouldKeep) {
      myFilterArray.push(this[i]);
    }
  }
  return myFilterArray
};

console.log(
  [1, 2, 3, 4, 5].myfilter(element => element % 2 == 0)
);