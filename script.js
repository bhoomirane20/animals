function showFact() {
  const facts = [
    "Elephants are the largest land animals on Earth.",
    "Dolphins are highly intelligent and social animals.",
    "Owls can rotate their heads almost 270 degrees.",
    "Cows have best friends and get stressed when separated.",
    "Giraffes have the same number of neck bones as humans (7)."
  ];

  const randomFact = facts[Math.floor(Math.random() * facts.length)];
  document.getElementById("fact-box").textContent = "🐾 " + randomFact;
}
