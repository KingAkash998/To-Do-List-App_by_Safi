let input = document.querySelector(".input");
let list = document.querySelector(".list");
let addbtn = document.querySelector(".addbtn");


addbtn.addEventListener("click", () => {
  additem();
});

window.addEventListener("keydown", (evt) => {
  if (evt.key == "Enter") {
    additem();
  }
});

const additem = () => {
  let item = document.createElement("li");
  item.innerHTML = `${input.value} <i></i>`;
  item.querySelector("i").addEventListener("click", () => {
    item.remove();
  });

  if (input.value != "") {
    list.prepend(item);
    input.value = "";
  }

  item.addEventListener('click',()=>{
    item.classList.add('active');
    item.style.backgroundColor = '#16113a75'
  })
  

};
