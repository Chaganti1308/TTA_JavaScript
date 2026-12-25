let url = 'https://staging.example.com/api/login?retry=true';

// includes() -- returns true/false
console.log(url.includes('example'));
console.log(url.includes('stage'));
console.log(url.includes('staging'));

// startswith()
console.log(url.startsWith('https'));
console.log(url.startsWith('www'));

// endsWith()
console.log(url.endsWith('.com'));
console.log(url.endsWith('true'));

// indexOf() -- returns the first matching index number
console.log(url.indexOf('t'));
console.log(url.indexOf('s'));
console.log(url.indexOf('z'));

// lastIndexOf() -- returns the last matching index number
console.log(url.lastIndexOf('t'));
console.log(url.lastIndexOf('s'));
console.log(url.lastIndexOf('z'));

// search() -
console.log(url.search(/login/));
