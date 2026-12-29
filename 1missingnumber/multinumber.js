let arry =[1,2,4,6,7,8,9,10]
let n = arry.length+1

function findnumber(arry,n){
  let missingnumber = []
  for (let i=1;i<=n;i++){
    if(arry.includes(i)===false){
      missingnumber.push(i)
    }
  }
  return missingnumber

}
console.log(findnumber(arry,n))