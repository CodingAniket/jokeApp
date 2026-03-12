let jokebtn=document.getElementById("joke-btn");
jokebtn.addEventListener("click",()=>{
    randomJokeGenerator();
 });
const randomJokeGenerator=async()=>{
    try{
let response=await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode");
let data=await response.json();
console.log(data);
document.getElementById("category").innerText=data.category;
if(data.type==="twopart")
document.getElementById("joke-text").innerHTML=`<p>${data.setup}<br>${data.delivery}</p>`;
else if(data.type==="single") document.getElementById("joke-text").innerHTML=`<p>${data.joke}</p>`;
} 
catch(error){
window.alert("Something went wrong...Try again later");
} }