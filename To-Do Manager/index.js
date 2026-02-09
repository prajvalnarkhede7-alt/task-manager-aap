let taskArr = JSON.parse(localStorage.getItem("myData")) || [];
const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");

function render() {
  list.innerHTML = "";
  taskArr.forEach((t, i) => {
    let li = document.createElement("li");
    li.textContent = t.name;
    if (t.done) li.style.textDecoration = "line-through";

    li.onclick = () => {
      taskArr[i].done = !taskArr[i].done;
      save();
    };

    let del = document.createElement("button");
    del.textContent = "X";
    del.onclick = (e) => {
      e.stopPropagation();
      taskArr.splice(i, 1);
      save();
    };

    li.appendChild(del);
    list.appendChild(li);
  });
}

function save() {
  localStorage.setItem("myData", JSON.stringify(taskArr));
  render();
}

addBtn.onclick = () => {
  let val = input.value.trim();
  if (!val) return;
  taskArr.push({name: val, done: false});
  input.value = "";
  save();
};

render();