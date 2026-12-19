/*
Write a function makerateLimiter(limit) that returns a function.
Each call to returned function should track usage and 
return true if under the limit, false if over/exceeded the limit.
*/

function makeRateLimiter(limit) {
    let usageCount = 0;

    function rateLimitCheck(){
        usageCount ++;
        // return usageCount <= limit;
        if(usageCount <= limit){
            return true;
        } else {
            return false;
        }
    }
    return rateLimitCheck;
}

let limiter = makeRateLimiter(3);
console.log(limiter());
console.log(limiter());
console.log(limiter());
console.log(limiter());
console.log(limiter());