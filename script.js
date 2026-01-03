function calculateFlames() {
  let name1 = document.getElementById("name1").value.trim().toLowerCase();
  let name2 = document.getElementById("name2").value.trim().toLowerCase();
  let result = document.getElementById("result");

  result.classList.remove("text-success", "text-danger", "text-warning");

  if (!name1 || !name2) {
    result.textContent = "Please enter both names";
    result.classList.add("text-danger");
    return;
  }

  if (name1 === name2) {
    result.textContent = "Names must be different";
    result.classList.add("text-warning");
    return;
  }

  let list1 = name1.replace(/\s/g, "").split("");
  let list2 = name2.replace(/\s/g, "").split("");

  for (let i = 0; i < list1.length; i++) {
    let index = list2.indexOf(list1[i]);
    if (index !== -1) {
      list1.splice(i, 1);
      list2.splice(index, 1);
      i--;
    }
  }

  let count = list1.length + list2.length;
  let flames = ["F", "L", "A", "M", "E", "S"];

  while (flames.length > 1) {
    let index = (count - 1) % flames.length;
    flames = flames.slice(index + 1).concat(flames.slice(0, index));
  }

  const map = {
    F: "Friends 🤝",
    L: "Love ❤️",
    A: "Affection 😊",
    M: "Marriage 💍",
    E: "Enemies 😈",
    S: "Siblings 👨‍👩‍👧",
  };

  result.textContent = "Relationship: " + map[flames[0]];
  result.classList.add("text-success");
}

// Reset function
function resetForm() {
  document.getElementById("name1").value = "";
  document.getElementById("name2").value = "";
  document.getElementById("result").textContent = "";
}

// Enter key support
document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    calculateFlames();
  }
});
