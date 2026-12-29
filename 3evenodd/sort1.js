let num = [12, 34, 45, 9, 8, 90, 3]

num.sort(
    (a,b)=>{
        if(a%2 != b%2){
            return a%2 == 0?-1:1
        }else{
            return a > b ?-1:1
        }
    }
)
console.log(num)