function maxRetryTracker(maxRetries){
    let attempts = 0;

    function retryAgain(testname){
        attempts++;
        if(attempts > maxRetries){
            return `${testname} has exceeded the maximum number of retries ${attempts}`;
        } else {
            return `${testname} is retrying... (${attempts}/${maxRetries})`;
        }
    }



    return retryAgain;
}

let retry = maxRetryTracker(3);
console.log(retry('Login Test'));
console.log(retry('Login Test'));
console.log(retry('Login Test'));
console.log(retry('Login Test'));