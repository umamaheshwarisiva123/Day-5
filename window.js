// alert("welcome all")
// function student(){
//     alert("welcome all")
// }
// confirm("hi")
// function student(){
//     let result = confirm("who is your future?");
//     if (result) {
//         alert("mother's family");

//     } else {
//         alert("mother in law's famil");
//     }
// }

// function student(){
    
//     let result = prompt("Enter the name");
//     if (result==null){
//        alert("null answer");

//     } else {
//         alert("hello" + result);
//     }
// }

// function student(){
//     let name = prompt("Enter student name");
//     let age = prompt("Enter age");
//     alert(
//         "Student name : " + name + 
//         "\nAge : " + age
//     );
    
// }


// function student(){
//     setTimeout(function(){
//         alert("hello")
//     },3000);
// }

// setInterval(student,1000);
// function student(){
//     let name = new Date();
//     document.getElementById("clock").innerHTML = name.toLocaleTimeString();
// }







var newWindow;

function student() {
    setTimeout(function () {
        newWindow = window.open("https://www.google.com", "_blank");
    }, 1000);
}


function students() {
    if (newWindow && !newWindow.closed) {
        newWindow.close();
    } else {
        alert("Window is already closed or browser blocked access.");
    }
}







