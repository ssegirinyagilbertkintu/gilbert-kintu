const helpForm = document.getElementById("help-form");
const emailInput = document.getElementById("email");
const issueInput = document.getElementById("issue");
const feedbackMessage = document.getElementById("feedback-message");

helpForm.addEventListener("submit", function (event) {
  // Prevent the browser from reloading the page on submit
  event.preventDefault();

  const emailValue = emailInput.value.trim();
  const issueValue = issueInput.value.trim();
  const missingItems = [];

  // Check if email is missing or invalid
  if (emailValue === "" || !emailValue.includes("@")) {
    missingItems.push("a valid campus email address");
  }

  // Check if issue text has at least 10 characters
  if (issueValue.length === 0) {
    missingItems.push("an issue description (at least 10 characters)");
  } else if (issueValue.length < 10) {
    const remaining = 10 - issueValue.length;
    missingItems.push(
      `at least ${remaining} more character${remaining === 1 ? "" : "s"} in the issue description (currently ${issueValue.length}/10)`
    );
  }

  // Display error explanation or success confirmation
  if (missingItems.length > 0) {
    feedbackMessage.textContent = "Submission incomplete. Please provide " + missingItems.join(" and ") + ".";
    feedbackMessage.className = "error";
  } else {
    feedbackMessage.textContent = `Thank you! Your issue has been logged for ${emailValue}.`;
    feedbackMessage.className = "success";
    helpForm.reset();
  }
});