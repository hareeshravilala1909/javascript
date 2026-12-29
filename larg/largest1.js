let arry = [23,34,74,74,78,76,56,87]

 let sortarry = arry.sort((a,b)=>a-b)//ascending order.
 
 let  larg = sortarry[arry.length-1]

 for (let i= sortarry.length -2;i>=0;i--){
    if(larg != sortarry[i]){
        console.log(sortarry[i])
        break //stops the loop.
    }
 }
 //console.log(larg)

 