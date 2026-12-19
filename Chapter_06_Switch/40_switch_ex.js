/*
Api Validation
response code - 200,201,404,403,401,
*/

let responseCode = 404;

switch(responseCode) {
    case 200 : 
        console.log('Success ..OK');
        break;
    case 202 : 
        console.log('Created');
        break;
    case 403 : 
        console.log('Forbidden');
        break;
    case 404 : 
        console.log('Not Found');
        break;
    default :
        console.log('No response is found');
        
        
        
}