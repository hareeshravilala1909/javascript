let arry =[12,-10,-8,12,26,23,23,34]

let sortarry = arry.sort((a,b)=>a-b)

//console.log(sortarry)

let big = sortarry[arry.length-1]

for (let i =sortarry.length-2;i>=0;i--){
    if(big !=sortarry[i])
        console.log(sortarry[i])
    break
}