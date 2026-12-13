//Loop
//eg: I need to print 1 to 10.
//same block of code repeats till it satisfy the condition
//different loops - forloop

//for loop
//syntax 
/*for (initialization; condition; increment / decrement) {
    code
}*/

/*for(let i=1; i<=100; i++)
{
    console.log(i);
}*/

//from 1 to 100 print only even no:


//While loop- checks condition first

/*let i=1;
while(i<=10)
{
    console.log(i);
    i++
}*/


/*let i=10;
while(i>=1)
{
    console.log(i);
    i--;
}*/

//do while loop; - atleaset one time it execute code. then only it will check the condition. if condition is false then also it will execute the code then checks the condition

/*let i=2
do{
    console.log("Hello javaScript");
    i++
}while(i<=5);*/

//break statement to stop the loop
/*for(let i=1; i<=10;i++){
    if(i===5){
        break;
    }
    console.log(i);
}*/

//continue statement example //if i value become 3 it will skip that value and continue
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}
