const arry= [1,12,13,14,14,15,15,16,34,45,64]


function uniqeArry(arry){
let uniqeArr=[]

for (ele of arry){
    if(uniqeArr.indexOf(ele)== -1){
        uniqeArr.push(ele)
    }
}

return uniqeArr
}

console.log(arry)
console.log(uniqeArry(arry))
// const result = [...new Set(arry)].sort((a,b)=>a-b)
// console.log(result)