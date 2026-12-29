const arr= [1,2,4,6,7,8,9,10]

let n= arr.length+1

function findingmissingnumber(){
    for(let i=1;i<=n;i++){
        if(arr.includes(i)===false){
            return i;
        }
    }
}
console.log(findingmissingnumber(arr,n))