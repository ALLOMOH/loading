const loadingDiv = document.querySelector(".loading");

let count = 0;
let loaded = false;

const interval =  setInterval (() =>{
    if(count < 101){
        loadcount.textContent = count++;
        progressbar.style.width = count++ + "%";
    }else if(loaded){
        loadingDiv.style.opacity = 0;
        clearInterval(interval);
        setTimeout(() => {
            loadingDiv.style.display = "none";
        }, 450)
    }
},25);


const handlerLading = () =>{
    console.log("loading");
    loaded = true;
}

window.addEventListener("load",() => {
    handlerLading();
})

window.removeEventListener("load",() => {
    handlerLading();
});



