const AC = document.getElementById("AC")
const DE = document.getElementById("DE")
const dot = document.getElementById("dot")
const slash = document.getElementById("slash")

const seven = document.getElementById("seven")
const eight = document.getElementById("eight")
const nine  = document.getElementById("nine")
const mult = document.getElementById("mult")

const four = document.getElementById("four")
const five = document.getElementById("five")
const six = document.getElementById("six")
const sub = document.getElementById("sub")

const one = document.getElementById("one")
const two = document.getElementById("two")
const three = document.getElementById("three")
const add = document.getElementById("add")

const zeze = document.getElementById("zeze")
const zero = document.getElementById("zero")
const equal = document.getElementById("equal")

const cursor = document.getElementById("cursor")

AC.addEventListener("click",function(){
    cursor.value = ""
})

DE.addEventListener("click",function(){
    let n = cursor.value.length
    cursor.value = cursor.value.slice(0,n-2) 
})

dot.addEventListener("click",function(){
    cursor.value = cursor.value + "."
})

slash.addEventListener("click",function(){
    cursor.value = cursor.value + "/"
})

seven.addEventListener("click",function(){
    cursor.value = cursor.value + "7"
})

eight.addEventListener("click",function(){
    cursor.value = cursor.value + "8"
})

nine.addEventListener("click",function(){
    cursor.value = cursor.value + "9"
})

mult.addEventListener("click",function(){
    cursor.value = cursor.value + "*"
})

four.addEventListener("click",function(){
    cursor.value = cursor.value + "4"
})

five.addEventListener("click",function(){
    cursor.value = cursor.value + "5"
})

six.addEventListener("click",function(){
    cursor.value = cursor.value + "6"
})

sub.addEventListener("click",function(){
    cursor.value = cursor.value + "-"
})

one.addEventListener("click",function(){
    cursor.value = cursor.value + "1"
})

two.addEventListener("click",function(){
    cursor.value = cursor.value + "2"
})

three.addEventListener("click",function(){
    cursor.value = cursor.value + "3"
})

add.addEventListener("click",function(){
    cursor.value = cursor.value + "+"
})

zeze.addEventListener("click",function(){
    cursor.value = cursor.value + "00"
})

zero.addEventListener("click",function(){
    cursor.value = cursor.value + "0"
})

equal.addEventListener("click",function(){
    cursor.value = eval(cursor.value)
})

