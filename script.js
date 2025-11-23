function appendTODisplay(a){
    document.getElementById('display').value +=a     //to append value
}

function calculate (){

let str=  document.getElementById('display').value
// console.log(eval(str))
let sol = eval(str)
document.getElementById('display').value = sol

}

function allclear(){

document.getElementById('display').value = ""    

}

function clearlastindex(){

    console.log('working')
}