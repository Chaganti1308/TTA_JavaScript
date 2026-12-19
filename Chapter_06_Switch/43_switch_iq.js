let testScore = 90;

switch(true){
    case(testScore >= 90) :
        console.log('Outstanding.. Top Performer!');
        break;
        
    case(testScore >= 80) :
        console.log('Excellent.. Above Expectations');
        break;
    
    case(testScore >= 70) :
        console.log('Good .. Meets the Expectations!');
        break;
    
    case(testScore >= 50) :
        console.log('Needs Improvement');
        break;
    
    default :
        console.log('Unsatisfactory!!!');
        
}