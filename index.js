const loadingDiv = document.querySelector(".loading");


let count = 0;

setInterval (() =>{
    loadcount.innerText = count;
    progressbar.style.width = `${count}%`;
    loadingDiv.style.opacity = count / 100;
    count >= 100 ? count = 0 : count++;
    
},1000);

