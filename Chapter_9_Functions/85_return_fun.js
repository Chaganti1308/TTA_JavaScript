function getTheStatusCode(code){
    if(code >=200 && code < 300) return 'Success';
    if(code >=400 && code < 500) return 'Client Error';
    if(code >=500) return 'Server Error';
}

getTheStatusCode(200);
getTheStatusCode(404);
getTheStatusCode(500);