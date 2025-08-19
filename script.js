const cards = document.querySelectorAll(".card")
const lists = document.querySelectorAll(".list");

for (const card of cards){
   card.addEventListener("dragstart", dragStartFunc)
   card.addEventListener("dragend", dragEndFunc);
}

for(const list of lists){
   list.addEventListener("dragover", drugOverFunc);
   list.addEventListener("dragenter", drugEnterFunc);
   list.addEventListener("dragleave", drugLeaveFunc);
   list.addEventListener("drop", dropFunc);
}

function dragStartFunc(e){
   e.dataTransfer.setData("text/plain", e.target.id)
   console.log(dragStartFunc)
}
function dragEndFunc(e) {
  console.log("drag-end")
}
function drugOverFunc(e){
   console.log('drugOverFunc')
   e.preventDefault()
}
function drugEnterFunc(e) {
   console.log("drag enter")
  e.preventDefault();
  this.classList.add("over")
}
function drugLeaveFunc(e){
   this.classList.remove("over")
}
function dropFunc(e){
   const id = e.dataTransfer.getData("text/plain")
   const card = document.getElementById(id)
   this.appendChild(card)
   this.classList.remove("over")
}