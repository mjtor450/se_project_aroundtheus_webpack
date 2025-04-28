// Imports
import Section from "../components/Section.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithImage from "../components/PopupWithImage.js";
import UserInfo from "../components/UserInfo.js";
import FormValidator from "../components/FormValidator.js";
import Card from "../components/Card.js";
import {
  initialCards,
  profileNameSelector,
  profileJobSelector,
  profileEditPopupSelector,
  addCardPopupSelector,
  imagePopupSelector,
} from "../utils/constants.js";
import logo from "../images/Logo+white.svg";
import avatar from "../images/jacques-cousteau-1.jpg";
import "../styles/index.css";

// Helper function to create a new Card
function createCard(data) {
  const card = new Card(data, "#card-template", ({ name, link }) => {
    imagePopup.open({ name, link });
  });
  return card.generateCard();
}

// Section to render initial cards
const cardSection = new Section(
  {
    items: initialCards,
    renderer: (item) => {
      const cardElement = createCard(item);
      cardSection.addItem(cardElement);
    },
  },
  ".elements"
);
cardSection.renderItems();

// User info (profile)
const userInfo = new UserInfo({
  nameSelector: profileNameSelector,
  jobSelector: profileJobSelector,
});

// Popup for Image Preview
const imagePopup = new PopupWithImage(imagePopupSelector);
imagePopup.setEventListeners();

// Popup for Profile Edit Form
const profilePopup = new PopupWithForm(profileEditPopupSelector, (formData) => {
  userInfo.setUserInfo(formData);
  profilePopup.close();
});
profilePopup.setEventListeners();

// Popup for Adding New Card
const addCardPopup = new PopupWithForm(addCardPopupSelector, (formData) => {
  const newCardElement = createCard(formData);
  cardSection.addItem(newCardElement);
  addCardPopup.close();
});
addCardPopup.setEventListeners();

// Set images
document.querySelector(".header__logo-image").src = logo;
document.querySelector(".profile__image").src = avatar;

// Form validation setup
const config = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__submit-button",
  inactiveButtonClass: "popup__submit-button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const profileFormValidator = new FormValidator(
  config,
  document.querySelector(".popup__form_type_edit-profile")
);
profileFormValidator.enableValidation();

const cardFormValidator = new FormValidator(
  config,
  document.querySelector(".popup__form_type_add-card")
);
cardFormValidator.enableValidation();

// Event Listeners for open buttons
document
  .querySelector(".profile__edit-button")
  .addEventListener("click", () => {
    const currentUserInfo = userInfo.getUserInfo();
    document.querySelector(".popup__input_type_name").value =
      currentUserInfo.name;
    document.querySelector(".popup__input_type_job").value =
      currentUserInfo.job;
    profilePopup.open();
  });

document.querySelector(".profile__add-button").addEventListener("click", () => {
  addCardPopup.open();
});
