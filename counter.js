const fetchData=async()=>{
    const response=await fetch("https://jsonplaceholder.typicode.com/users");  
    const response1=await fetch("https://jsonplaceholder.typicode.com/photos");
const response2=await fetch("https://jsonplaceholder.typicode.com/todos");
if (response1.ok){
 const data=await response1.json();
        console.log(data);   
}
if(response.ok==true){
const data=await response.json();
        console.log(data); 
}
if(!response.ok||!response1.ok||!response2.ok){}







    console.log(response1);
        const data=await response1.json();
        console.log(data);
};
 fetchData1();
        const fetchData2=async()=>{
          const response2=await fetch("https://jsonplaceholder.typicode.com/todos");
          console.log(response2.ok); 
          if(response2.ok==true){
          const data=await response2.json(); 
           console.log(data);
          }
        };
         fetchData2();

         const fetchData=async()=>{
    try{
    const response=await fetch("https://jsonplaceholder.typicode.com/usecrs");  
        if(response.ok===true){
     const data= await response.json();
        console.log(data);       
    } else{
        
        throw new Error("something is wrong");
    }
} catch (err){
    console.log("Error",err);
}  
    
};
 fetchData();


