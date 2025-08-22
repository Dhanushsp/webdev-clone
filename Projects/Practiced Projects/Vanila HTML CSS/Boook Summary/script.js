var button=document.querySelector(".button")
var overlay=document.querySelector(".overlay")
var popupbox=document.querySelector(".popup-box")

function def(event){
    event.preventDefault()
}

button.addEventListener("click",function(){
    overlay.style.display="block"
    popupbox.style.display="block"
})

//select cancel button
var cancelpopup=document.getElementById("cancel-popup")

cancelpopup.addEventListener("click",function close(){
    overlay.style.display="none"
    popupbox.style.display="none"
})

//select container, input-title, input-author, input-description, add-book
var container=document.querySelector(".container")
var inputtitle=document.getElementById("input-title")
var inputauthor=document.getElementById("input-author")
var inputdescription=document.getElementById("input-description")
var addbook=document.getElementById("add-book")


addbook.addEventListener("click",function(event){
    event.preventDefault()   
    var div=document.createElement("div")
    div.setAttribute("class","bookcontainer")
    div.innerHTML=`<h1>${inputtitle.value}</h1>
            <h4>${inputauthor.value}</h4>
            <p>${inputdescription.value}</p>
            <button>Delete</button>`
    
    container.append(div)

    overlay.style.display = "none";
    popupbox.style.display = "none";

})

function deletebook(event){
    event.target.parentElement.remove();
}
