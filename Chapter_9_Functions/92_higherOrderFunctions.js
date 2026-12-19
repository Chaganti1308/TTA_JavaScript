function runTestWithLogging(testFunction, testName){
    console.log(`Starting Test : ${testName}`);
    let result = testFunction();
    console.log(`Finishing Test : ${testName} --> Result : ${result}`);
    return result;
}

function testFunction(){
    return 'Pass'
}

// console.log(runTestWithLogging(testFunction,'Login Test'));
runTestWithLogging(testFunction,'Login Test');