let arr=[3,5,8,10,23,45,15,54,32]
let len= arr.length
let somma =arr.reduce((acc,n)=>{
acc+=n;
return(acc);
})
console.log(`La media dell'array è ${(somma/len).toFixed(3)}`);
let valori_minori_media=arr.filter((el)=> el<(somma/len));
console.log(valori_minori_media);
console.log(`I valori inferiori alla media sono ${valori_minori_media.length}`)
