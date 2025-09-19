// for(var a = 1; a <= 10; a++) {
//     document.write(a, "hello world <br>");
// }
var tablenumber = +prompt("Enter a table:");
var tablerange = +prompt("Enter range:");

for (var i = 1; i <= tablerange; i++) {
    document.write(tablenumber + " x " + i + " = " + (tablenumber * i) + "<br>");
}


// var city = prompt("Enter your city name");

// var match = "yes";

// var citiesArr = ["Karachi","Lahore","Multan"];

// for (var i = 0; i <= 2; i++) {
//     if (city == citiesArr[i]){
//         match = "no";
//         console.log("allow")
//     }
// }

// if(match == "yes") {
//     console.log("not allow");
// }

