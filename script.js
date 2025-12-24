const addForm = document.querySelector(".add");
const searchForm = document.querySelector('.search');
const list = document.querySelector(".todos");
const containerModal = document.querySelector(".modal-container");
const btn_closeModal = containerModal.querySelector(".btn--close__modal");
const overlayModal = containerModal.querySelector(".overlay");
const boxPopup = containerModal.querySelector(".popup");
const generateTemplate = (todo) => {
  todo = `${todo[0].toUpperCase()}${todo.slice(1).toLowerCase()}`;
  const html = `<li class="lsit-group-item   text-light d-flex            justify-content-between align-items-center">
    <span>${todo}</span>
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 delete pointer">
  <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>

    </li>`;
  list.insertAdjacentHTML("beforeend", html);
};
addForm.addEventListener("submit", function (e) {
  e.preventDefault();
  // O This se faz referencia a formulario
  const todo = this.add.value.trim();
  if (todo !== "" && todo.length) {
    generateTemplate(todo);
  }
  else containerModal.classList.remove("hidden");
  boxPopup.style.transform = "translate3d(0,0,0)";
   addForm.reset()
});

function closeModal(e) {
  //  prettier-ignore
  if (
    e.target.classList.contains("overlay") ||
    e.target.classList.contains("btn--close__modal") ||
    e.key === "Escape"
  ) {
    containerModal.classList.add("hidden");
    boxPopup.style.transform = "translate3d(0,-840px,0)";
  }
}

// Cloasing the mdoal
containerModal.addEventListener("click", closeModal);
document.addEventListener("keydown", function(e){
  if(!containerModal.classList.contains('hidden'))
    closeModal(e);
});

const removeElement = (event) =>{
  event.preventDefault()
  if(event.target.classList.contains('delete')){
    const element = event.target.closest('li')
    element.remove()
    //  event.target.parentElement.remove();
  }
}

list.addEventListener('click',removeElement)



// filtring element
const filterTodos = function(element){
  element = element.toLowerCase()
  const elementsList = [...list.children]
  elementsList.filter(el => {
  const l =  el.textContent[0].toUpperCase().slice(1).toLowerCase()
  console.log(l)
    if(!el.textContent.includes(element))
      el.classList.add('hidden')
    else
       el.classList.remove("hidden");
  })
console.log(element,elementsList)
}
// keyup event
searchForm.addEventListener('keyup',function(event){
const inputSearch = event.target.value.trim();
filterTodos(inputSearch)

})