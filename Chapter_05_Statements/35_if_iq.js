if ('hello') console.log('String is truthy'); // String is truthy
if (12) console.log('String is truthy'); // String is truthy
if ([]) console.log('String is truthy'); // String is truthy
if ({ }) console.log('String is truthy'); // String is truthy


if ('') console.log("Won't print"); // not print
if(null) console.log("Won't print"); // won't print
if(undefined) console.log("Won't print"); // won't print
if(NaN) console.log("Won't print"); // won't print

