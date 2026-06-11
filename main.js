let id=(id)=>document.getElementById(id);
let classes=(classes)=>document.getElementsByClassName(classes);

let username=id("username");
let password=id("password");
let email=id("email");
let form=id("form");
let errorMsg=classes("error");
let successicon=classes("success-icon");
 let failureicon=classes("failure-icon");

 form.addEventListener("submit",(e)=>{
 e.preventDefault();

 })
 let engine=(id,serial,massage)=>{
    if(id.value.trim()==""){
        errorMsg[serial].innerHTML=massage;
        failureicon[serial].computedStyleMap.opacity="1";
        successicon[serial].computedStyleMap.opacity="0"; 
    }else{
        errorMsg[serial].innerHTML="";
        failureicon[serial].computedStyleMap.opacity="0";
        successicon[serial].computedStyleMap.opacity="1"; 
    }

 };