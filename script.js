function calculateAccuracy(flameFinal) {
  const date1 = document.getElementById("date1").value;
  const date2 = document.getElementById("date2").value;

  // Base weights for FLAMES results
  const baseWeights = {
    M: 90, // Marriage
    L: 75, // Love
    A: 65, // Affection
    F: 55, // Friends
    S: 45, // Siblings
    E: 30, // Enemies
  };

  let accuracy = baseWeights[flameFinal] || 50;

  // If both dates provided, calculate date similarity bonus
  if (date1 && date2) {
    const d1 = new Date(date1);
    const d2 = new Date(date2);

    // Same birth month: +10%
    if (d1.getMonth() === d2.getMonth()) {
      accuracy += 10;
    }

    // Same birth day: +15%
    if (d1.getDate() === d2.getDate()) {
      accuracy += 15;
    }

    // Age difference within 5 years: +10%
    const ageDiff = Math.abs(d1.getFullYear() - d2.getFullYear());
    if (ageDiff >= 0 && ageDiff <= 5) {
      accuracy += 10;
    }

    // Same zodiac sign would add bonus, but using simpler logic here
  }

  // Cap accuracy at 100%
  return Math.min(accuracy, 100);
}

function calculateFlames() {
  let name1 = document.getElementById("name1").value.trim().toLowerCase();
  let name2 = document.getElementById("name2").value.trim().toLowerCase();
  let result = document.getElementById("result");

  result.className = "mt-4 fw-bold fs-5";

  if (!name1 || !name2) {
    result.textContent = "Please enter both names ❌";
    result.classList.add("text-danger");
    return;
  }

  name1 = name1.replace(/\s/g, "");
  name2 = name2.replace(/\s/g, "");

  if (name1 === name2) {
    result.textContent = "Names must be different ⚠️";
    result.classList.add("text-warning");
    return;
  }

  let a = name1.split("");
  let b = name2.split("");

  for (let i = 0; i < a.length; i++) {
    let idx = b.indexOf(a[i]);
    if (idx !== -1) {
      a.splice(i, 1);
      b.splice(idx, 1);
      i--;
    }
  }

  let count = a.length + b.length;
  let flames = ["F", "L", "A", "M", "E", "S"];
  let index = 0;

  while (flames.length > 1) {
    index = (index + count - 1) % flames.length;
    flames.splice(index, 1);
  }

  const map = {
    F: "Friends 🤝",
    L: "Love ❤️",
    A: "Affection 😊",
    M: "Marriage 💍",
    E: "Enemies 😈",
    S: "Siblings 👨‍👩‍👧",
  };

  let final = flames[0];
  result.textContent = "Relationship: " + map[final];
  result.classList.add("text-success");
  result.classList.add("result-glow");

  // Calculate accuracy based on FLAMES result and optional date inputs
  const accuracy = calculateAccuracy(final);

  // Display accuracy if dates provided
  if (accuracy > 0) {
    document.getElementById("accuracyValue").textContent = accuracy + "%";
    document.getElementById("accuracyDisplay").style.display = "block";
  } else {
    document.getElementById("accuracyDisplay").style.display = "none";
  }

  // 🎬 cinematic for all results
  showCinematicResult(map[final]);
}

function resetForm() {
  document.getElementById("name1").value = "";
  document.getElementById("name2").value = "";
  document.getElementById("date1").value = "";
  document.getElementById("date2").value = "";
  document.getElementById("result").textContent = "";
  document.getElementById("result").classList.remove("result-glow");
  document.getElementById("accuracyDisplay").style.display = "none";
}

document.addEventListener("keydown", (e) => {
  if (
    e.key === "Enter" &&
    (document.activeElement.id === "name1" ||
      document.activeElement.id === "name2")
  ) {
    calculateFlames();
  }
});

function showCinematicResult(text) {
  const overlay = document.getElementById("cinematicOverlay");
  const relationText = document.getElementById("relationText");

  relationText.textContent = text;

  // Reset animation by removing class
  overlay.classList.remove("show");

  // Force reflow to ensure CSS transitions restart on re-trigger
  void overlay.offsetHeight;

  // Add class to trigger animation
  overlay.classList.add("show");

  // Auto-hide after animation completes
  setTimeout(() => overlay.classList.remove("show"), 3000);
}
