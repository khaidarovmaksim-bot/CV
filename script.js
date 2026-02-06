const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

const contacts = document.querySelectorAll(".contact")

contacts.forEach(contact => {
  contact.addEventListener("click", () => {
    contact.classList.toggle("flipped");
  });
});