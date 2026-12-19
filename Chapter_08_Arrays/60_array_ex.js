let browsers = ['chrome','firefox','safari','opera','edge'];

console.log(browsers);

browsers.push('brave');
console.log('After Push():',browsers);

browsers.pop();
console.log('After pop() : ', browsers);

for (let i = 0 ; i < browsers.length ; i++){
    if(browsers[i] === 'safari'){
        console.log('Found the browser from the given list');
        
    } 
    
}

