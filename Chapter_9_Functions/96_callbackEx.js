// callback

function checkResult(score, callback){
    callback(score);
}

function passOrFail(marks){
    if (marks >= 40){
        console.log("Student Passed");
    } else {
        console.log('Student Failed');
    }
}

checkResult(45, passOrFail);
checkResult(40, passOrFail);
checkResult(39, passOrFail);