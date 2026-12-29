let arry = [10,10,-20,20,30,-23,39,78,97,98,-10]

let sortarry = arry.sort((a,b)=>a-b)
 let uniqe = [...new Set(sortarry)]
console.log(uniqe)

 console.log(sortarry[arry.length-2])