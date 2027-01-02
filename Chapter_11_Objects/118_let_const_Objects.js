const config = {
    browser : 'Safari',
    timout : 3000
};

console.log(config);

// config.retries = 3; // reassignment is not possible
// console.log(config);

let configure = {
    browser : 'Safari browser',
    timeout : 2000
};

console.log(configure);

configure.retries = 3; // reassignment is  possible
configure.timeout = 5000;
configure.browser = 'chrome';
console.log(configure);
