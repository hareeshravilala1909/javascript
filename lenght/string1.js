let langs = ['html','css','javascript','python','java', 'react jss']

let longest = langs[0]

for (i=1; i<langs.length; i++){
    if(longest.length<langs[i].length){
        longest = langs[i]
    }
}
console.log(longest)