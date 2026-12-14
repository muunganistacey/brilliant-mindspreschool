const joinForm = document.getElementById("join-form");
const formStatus = document.getElementById("form-status");

joinForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  formStatus.textContent = "Sending...";

  try {
    const response = await fetch(joinForm.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(joinForm),
    });
    const result = await response.json();

    if (result.success) {
      joinForm.reset();
      formStatus.textContent =
        "Thank you! We have your enquiry and will contact you soon.";
    } else {
      throw new Error("Not sent");
    }
  } catch (error) {
    formStatus.textContent =
      "Sorry, something went wrong. Please try again or phone us.";
  }
});