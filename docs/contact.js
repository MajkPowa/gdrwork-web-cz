for (const form of document.querySelectorAll(".gdr-enquiry-form")) {
  const returnUrl = form.elements.namedItem("_next");
  if (location.protocol === "https:" || location.protocol === "http:") {
    returnUrl.value = new URL(returnUrl.dataset.returnPath, document.baseURI).href;
  }
  const button = form.querySelector('button[type="submit"]');
  window.addEventListener("pageshow", () => { button.disabled = false; });
  form.addEventListener("invalid", (event) => {
    const field = event.target;
    if (field.validity.valueMissing) {
      field.setCustomValidity("Vyplňte prosím povinné pole.");
    } else if (field.type === "email" && field.validity.typeMismatch) {
      field.setCustomValidity("Zadejte platnou e-mailovou adresu.");
    } else if (field.type === "date" && field.validity.badInput) {
      field.setCustomValidity("Zadejte platné datum.");
    }
  }, true);
  for (const eventName of ["input", "change"]) {
    form.addEventListener(eventName, (event) => {
      if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
    });
  }
  form.addEventListener("submit", (event) => {
    if (button.disabled) {
      event.preventDefault();
      return;
    }
    button.disabled = true;
  });
}
