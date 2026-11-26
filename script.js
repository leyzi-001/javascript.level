var username = "admin";
var password = "12345678";
var age = 18;
var username = prompt("your username");
var password = prompt("your password");
var age = prompt("your age");

if (username == "admin" && password == "12345678") {
  if (age >= 18) {
    console.log("welcome to the system");
  } else {
    console.log("You are too young");
  }
} else {
  console.log("Wrong login or password");
}
