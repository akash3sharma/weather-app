let button = document.getElementById("btn");

button.addEventListener("click", function () {
    let city = document.getElementById("in").value;
    if(city==""){
        window.alert("enter a proper name")
    }else{
    console.log(city);
    document.getElementById("in").value="";}
});


