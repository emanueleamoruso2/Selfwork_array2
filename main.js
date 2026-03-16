let a=[2,8,10,23,7];
let valori_inferiori=[];
let m=a.reduce((acc,n)=>{
acc+=n
let media= acc/a.length;
for(let i=0;i<a.length;i++){
if(a[i]<media){
valori_inferiori[i]=a[i];
}
}
return(media);
})

console.log(m);
console.log(valori_inferiori);
console.log(valori_inferiori.length);