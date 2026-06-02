function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  let li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  let span = document.createElement("span");
  span.textContent = task;

  span.onclick = function() {
    span.classList.toggle("text-decoration-line-through");
  };

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn btn-danger btn-sm";

  deleteBtn.onclick = function() {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}