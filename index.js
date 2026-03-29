// alert("Hello")
document.addEventListener("DOMContentLoaded",function(){
    // console.log("Bonsoir!")
    const boite=document.getElementById('color-box');
    // console.log(boite)
    const btn=document.getElementById("change-color-btn");
    // console.log(btn)
    function GetRandomColor(){
        return "#" + Math.random().toString(16).slice(-6)
    }
    btn.addEventListener("click", function(){
        boite.style.backgroundColor = GetRandomColor() 
    })
})