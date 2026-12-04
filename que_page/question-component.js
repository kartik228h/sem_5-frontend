/** Render one question and its option list from plain data props. */
function renderQuestionComponent({ question, options, selectedOption, onSelect }) {
    const fragment = document.createDocumentFragment();
    const heading = document.createElement("h2");
    heading.id = "question-text";
    heading.textContent = question;
    fragment.append(heading);

    const answerLabel = document.createElement("p");
    answerLabel.className = "answer-label";
    answerLabel.textContent = "Choose the correct code";
    fragment.append(answerLabel);

    const list = document.createElement("div");
    list.id = "options-list";
    list.className = "options-list";
    list.setAttribute("role", "radiogroup");
    list.setAttribute("aria-label", "Answer choices");

    options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "answer-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = String(index);
        radio.checked = selectedOption === option;
        radio.setAttribute("aria-label", `Option ${String.fromCharCode(65 + index)}`);
        radio.addEventListener("change", () => onSelect(option));

        const code = document.createElement("pre");
        const codeContent = document.createElement("code");
        codeContent.textContent = option;
        code.append(codeContent);
        label.append(radio, code);
        list.append(label);
    });

    fragment.append(list);
    return fragment;
}
