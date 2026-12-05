const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedbackEl = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("submit-btn");

  if (!form || !feedbackEl || !submitBtn) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    feedbackEl.classList.remove(
      "hidden",
      "bg-red-100",
      "text-red-900",
      "bg-emerald-100",
      "text-emerald-950"
    );

    if (!name || !email || !subject || !message) {
      feedbackEl.textContent = "Por favor, preencha todos os campos obrigatórios.";
      feedbackEl.classList.add("bg-red-100", "text-red-900");
      return;
    }

    const payload = Object.fromEntries(formData.entries());
    payload.subject = `[Site Wansati Wachonga] ${subject} — ${name}`;
    // Ajuda quem responde o e-mail a responder diretamente para quem preencheu o formulário
    payload.replyto = email;

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "A enviar...";

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        feedbackEl.textContent = "A sua mensagem foi enviada. Obrigada por contactar a Cooperativa.";
        feedbackEl.classList.add("bg-emerald-100", "text-emerald-950");
        form.reset();
      } else {
        feedbackEl.textContent = result.message || "Não foi possível enviar a mensagem. Tente novamente.";
        feedbackEl.classList.add("bg-red-100", "text-red-900");
      }
    } catch {
      feedbackEl.textContent = "Erro de ligação. Verifique a sua internet e tente novamente.";
      feedbackEl.classList.add("bg-red-100", "text-red-900");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

document.addEventListener("DOMContentLoaded", initContactForm);