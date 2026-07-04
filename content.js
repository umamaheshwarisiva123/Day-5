// var a = document.getElementById("index")
// console.log(a.textContent="correct");


// var a = document.getElementById("index");
// function click(){
//     console.log(a.textContent="correct");
// }


var a = document.getElementById("abc");
a.addEventListener("click",function click(){
    document.getElementById("index").innerHTML = "clicked";
});

var b = document.getElementById("def")
b.addEventListener("dblclick",function click(){
    document.getElementById("index").innerHTML = "clicked";
});

var c = document.getElementById("ghi")
b.addEventListener("mouseover",function click(){

    document.getElementById("ghi").innerHTML = "clicked";
    c.body.style.backgroundColor
});



