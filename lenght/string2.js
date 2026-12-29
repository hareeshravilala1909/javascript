let langs = ['html','css','javascript','python','java', 'react jss']

let maxlength = langs[0].length

for (i=1; i<langs.length; i++){
    if(maxlength<langs[i].length){
        maxlength = langs[i].length
    }
}
console.log(maxlength)