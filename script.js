const checkbox = document.getElementById("checkbox");
const status = document.getElementById("status");
const title = document.getElementById("todo-title");
const timeRemaining = document.getElementById("time-remaining");

const dueDate = new Date("2026-04-18T18:00:00");

function updateTime() {
  const now = new Date();
  const diff = dueDate - now;

  if (diff <= 0) {
    timeRemaining.textContent = "Overdue by a few moments";
    return;
  }

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 1) {
    timeRemaining.textContent = `Due in ${days} days`;
  } else if (days === 1) {
    timeRemaining.textContent = "Due tomorrow";
  } else if (hours > 0) {
    timeRemaining.textContent = `Due in ${hours} hours`;
  } else {
    timeRemaining.textContent = "Due now!";
  }
}

updateTime();
setInterval(updateTime, 60000);

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    status.textContent = "Done";
    title.style.textDecoration = "line-through";
  } else {
    status.textContent = "Pending";
    title.style.textDecoration = "none";
  }
});

document.querySelector('[data-testid="test-todo-edit-button"]').onclick = () =>
  console.log("edit clicked");

document.querySelector('[data-testid="test-todo-delete-button"]').onclick =
  () => alert("Delete clicked");
