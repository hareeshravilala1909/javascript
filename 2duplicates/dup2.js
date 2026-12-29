const num =[12,13,24,25,12,13,24,24,34]

function dupnumber(){
  let uniqenum=[]
  for(let value of num){
    if(uniqenum.indexOf(value)===-1){
      uniqenum.push(value)
    }
  }
  return uniqenum
}
console.log(dupnumber(num))