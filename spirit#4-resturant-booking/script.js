const reservationButton = document.querySelector(".reservation__button");
const reservationModal = document.querySelector("#reservation-modal");
const reservationCloseBtn = reservationModal.querySelector(".modal__close-btn");
const reservationForm = reservationModal.querySelector(".form");
const confirmationModal = document.querySelector("#confirmation-modal");
const confirmationCloseBtn =
  confirmationModal.querySelector(".modal__close-btn");
const confirmationTextEl = confirmationModal.querySelector(".modal__text");

function openModal(modal) {
  modal.classList.add("modal_visible");
}

function closeModal(modal) {
  modal.classList.remove("modal_visible");
}

reservationButton.addEventListener("click", () => {
  openModal(reservationModal);
});

reservationCloseBtn.addEventListener("click", () => {
  closeModal(reservationModal);
});

function getConfirmationMessage(values) {
  return `Hi, ${values.name}! Your reservation for ${values.number} has been made for ${values.datetime}. A confirmation email has been sent to ${values.email}.`;
}

function handleReservationSubmit(evt) {
  evt.preventDefault();

  const name = evt.target.name.value;
  const number = evt.target.number.value;
  const datetime = evt.target.datetime.value;
  const email = evt.target.email.value;
  const values = { name, number, datetime, email };

  confirmationTextEl.textContent = getConfirmationMessage(values);

  openModal(confirmationModal);
  closeModal(reservationModal);
}
reservationForm.addEventListener("submit", handleReservationSubmit);

confirmationCloseBtn.addEventListener("click", () => {
  closeModal(confirmationModal);
});
