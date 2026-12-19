// ?? - if value is present in left hand side , returns that one
//      if value on the left hand is null/undefined, return right side value, if not left side value

let val = null ?? 'default';
console.log(val);

let val2 = undefined ?? 'def';
console.log(val2);

let val3 = 0 ?? 15;
console.log(val3);
