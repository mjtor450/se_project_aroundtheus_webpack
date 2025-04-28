import Popup from "./Popup.js";

class popupWithForm extends Popup {
  constructor(popupSelector, handleFormSubmit) {
    super(popupSelector);
    this._popupForm = this._popupElement.querySelector(".popup__form");
    this._handleFormSubmit = handleFormSubmit;
  }

  close() {
    this._popupForm.reset();
    super.close();
  }
}

//index.js

const newCardPopup = new popupWithForm("#add-card-modal", () => {});
newCardPopup.open();

newCardPopup.close();
