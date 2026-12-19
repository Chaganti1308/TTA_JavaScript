let numArr = [1,2,3];

console.log('Original Array :',numArr);

// push -- add at end
numArr.push(4,5,6);
console.log(numArr);

// pop() - at the end
numArr.pop();
console.log(numArr);

// unshift() -- add the elements at start of array
numArr.unshift(0);
console.log(numArr);

// shift() -- remove the elements at start of array
numArr.shift();
console.log(numArr);

// SLice() -- extracts from array -- slice(start index, end index)
console.log(numArr.slice(2,5));

// Splice() -- extracts from array -- slice(start index, delete count,...items to add)
console.log(numArr);
console.log(numArr.splice(1,0,20,30,40,50));
console.log(numArr);


