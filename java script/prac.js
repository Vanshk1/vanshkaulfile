let random = Math.random()
let first, second, third;
if(random<0.33){
    first= "crazy"
}    
else if(random<0.66 && random>=0.33){
    first= "amazing"
}
 else{
    first= "fire"
}


if(random<0.33){
    second= "engine"
}    
else if(random<0.66 && random>=0.33){
    second= "food"
}
 else{
    second= "hi"
 }

console.log(`${first} ${second}`)