// statuscode >= 200 && statuscode < 300

function validateStatusCode(statusCode){
    if(statusCode >= 200 && statusCode < 300){
        console.log('Request is fine');
    } else {
        console.log('Request is not fine');
    }
}

validateStatusCode(200)
validateStatusCode(201)
validateStatusCode(204)
validateStatusCode(400)
validateStatusCode(300)

// simple arrow function
const validateStatusCodeArrow = (statusCode) => {
    if(statusCode >=200 && statusCode <300){
        console.log('Request is OK');
    }
}

validateStatusCodeArrow(200);
validateStatusCodeArrow(300);
validateStatusCodeArrow(204);


// function EXpr

const validateStatusCodeExpr = function(statusCode){
    if(statusCode >=200 && statusCode <300){
        console.log('Request is OK');
    }
}

validateStatusCodeExpr(200);
validateStatusCodeExpr(400);