import { question as input } from "readline-sync";
function getStr(text){
let valid = false
while(!valid){
let str = input(text)
if (str.trim()){
    return str
}
}

}

function getValidNumber(text,max,min){
    let valid = false
    while(!valid){
    let number = input(text)
    let num = parseFloat(number)  
      
    if(num > min && num < max){
        valid = true
        return num
    }
    else 
    console.log("number out of range ");
    
    
}
    

}


function getYear(){
    let year = getValidNumber("please enter an year between 1900 - 2026\n",2027,1899)
    return year
}
function getRank(){
    let rank = getValidNumber("please enter a rank between 0 - 10\n",11,-1)
    return rank
}


export {getStr,getYear,getRank}