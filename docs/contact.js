for (const form of document.querySelectorAll("form[data-gdr-subject]")) {
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector("[data-form-status]");
  let pending = false;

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
    form.addEventListener(eventName, ({target}) => {
      if (typeof target.setCustomValidity === "function") target.setCustomValidity("");
    });
  }
  if (!window.fetch || !window.FormData || !window.AbortController) continue;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (pending) return;
    pending = true;
    button.disabled = true;
    form.setAttribute("aria-busy", "true");
    status.textContent = "Odesíláme zprávu…";
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const endpoint = new URL(form.action);
      endpoint.pathname = "/ajax" + endpoint.pathname;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {Accept: "application/json"},
        body: new FormData(form),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || String(result.success).toLowerCase() !== "true") throw new Error();
      form.reset();
      status.textContent = "Děkujeme. Vaše zpráva byla přijata ke zpracování.";
    } catch {
      status.textContent = "Odeslání se nepodařilo potvrdit. Vyplněné údaje jsme ponechali ve formuláři. Můžete nás kontaktovat na jednatel@gdrwork.cz.";
    } finally {
      clearTimeout(timeout);
      pending = false;
      button.disabled = false;
      form.removeAttribute("aria-busy");
    }
  });
}
