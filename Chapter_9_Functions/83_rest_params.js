// Rest Parameters
function add(...numbers){
    console.log(numbers);
}

add(10,20,30,40,50);

function logResults(suiteName, ...results){
    console.log(`Results for ${suiteName}:`);
    console.log('Results:', `${results.join(',')}`);
}

logResults('Login', 'Pass', 'Fail','Pass','Pass','Pass','Fail');