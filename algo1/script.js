document.addEventListener("DOMContentLoaded", function () {
  var checkButton = document.getElementById("check-quiz");
  var toggleButton = document.getElementById("toggle-key");
  var answerKey = document.getElementById("answer-key");

  if (checkButton) {
    checkButton.addEventListener("click", function () {
      var questions = document.querySelectorAll(".question");
      var score = 0;
      var unanswered = 0;

      questions.forEach(function (question) {
        var correct = question.dataset.answer;
        var selected = question.querySelector("input:checked");

        question.querySelectorAll("label").forEach(function (label) {
          label.classList.remove("correct", "incorrect");
        });

        if (!selected) {
          unanswered += 1;
          return;
        }

        var selectedLabel = selected.closest("label");
        if (selected.value === correct) {
          selectedLabel.classList.add("correct");
          score += 1;
        } else {
          selectedLabel.classList.add("incorrect");
          var correctInput = question.querySelector('input[value="' + correct + '"]');
          if (correctInput) {
            correctInput.closest("label").classList.add("correct");
          }
        }
      });

      checkButton.textContent = unanswered
        ? "Výsledek: " + score + " / " + questions.length + " (nezodpovězeno: " + unanswered + ")"
        : "Výsledek: " + score + " / " + questions.length;
    });
  }

  if (toggleButton && answerKey) {
    toggleButton.addEventListener("click", function () {
      var visible = answerKey.classList.toggle("visible");
      toggleButton.setAttribute("aria-expanded", String(visible));
      toggleButton.textContent = visible
        ? "Skrýt klíč správných odpovědí"
        : "Zobrazit klíč správných odpovědí";
    });
  }
});
