//tag
var body=document.getElementsByTagName("body");
console.log(body[0]);

let a=[1,2,3,4,5,6,7];

for(let i=0; i<a.length; i++){

    console.log(`2*${a[i]}=`,a[i]);
}
console.log(a);

let b=a.map((el,ui)=>{
console.log(`2*${el}=`,el*2)
});

console.log(a);

// let aa="4";
// if(aa==4){
//     console.log("value is same");
// }else if(aa==40){
//     console.log("value is 40");
// }else if(aa==90){
//     console.log("value is 90");
// }else{
//     console.log("value not same");
// }

    
        let c=50;
        if(c>=90){
            console.log("bike");
        }else if(c>=80){
            console.log("party");
        }else if(c>=70){
            console.log("game")
        }else{
            console.log("nthg");
        }

    
