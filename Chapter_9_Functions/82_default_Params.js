function retry(testName, maxRetries = 3, delay=1000){
    console.log(`Retrying ${testName} for ${maxRetries} times with a delay of ${delay}ms`);
}

retry('Login');
retry('AddToCart', 4, 500);
retry('Checkout', 5, 2500);

