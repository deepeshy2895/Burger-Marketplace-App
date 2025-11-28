window.addEventListener("scroll",function(){
    const nav = document.getElementById("navbar");
    if(window.scrollY > 100){
        nav.style.backgroundColor = "#2e855c";
    }
    else{
        nav.style.backgroundColor = "#5629be";
    }
})