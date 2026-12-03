
// ======================================
// MINDSET - MULTI-PAGE JAVASCRIPT
// WITH PERMANENT GUEST DATA STORAGE
// ======================================

const $ = id => document.getElementById(id);

// ======================================
// CUSTOM ALERT FUNCTIONS
// ======================================

let alertCallback = null;

function showAlert(message, title = "Success!", icon = "✓") {
    $("alertTitle").textContent = title;
    $("alertMessage").textContent = message;
    $("alertIcon").textContent = icon;

    $("alertCancel").classList.add("hidden");
    $("alertConfirm").textContent = "OK";

    alertCallback = null;
    $("customAlert").classList.add("show");
}

function showConfirm(message, callback, title = "Are you sure?") {
    $("alertTitle").textContent = title;
    $("alertMessage").textContent = message;
    $("alertIcon").textContent = "?";

    $("alertCancel").classList.remove("hidden");
    $("alertConfirm").textContent = "Yes, Continue";

    alertCallback = callback;
    $("customAlert").classList.add("show");
}

function closeAlert(confirmed = false) {
    $("customAlert").classList.remove("show");

    if (alertCallback) {
        const callback = alertCallback;
        alertCallback = null;

        if (confirmed) {
            callback();
        }
    }
}

$("alertConfirm").addEventListener("click", () => {
    closeAlert(true);
});

$("alertCancel").addEventListener("click", () => {
    closeAlert(false);
});

// ======================================
// LOCAL STORAGE
// ======================================

function getData(key) {
    try {
        return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function normalize(value) {
    return String(value || "")
        .trim()
        .toLowerCase()
        .replace(/[.,!?]/g, "");
}

// ======================================
// GLOBAL VARIABLES
// ======================================

let editingNoteId = "";
let editingQuestionId = "";

let quizQuestions = [];
let quizIndex = 0;
let quizResults = [];
let answered = false;

// ======================================
// PAGE NAVIGATION
// ======================================

function showPage(pageId) {

    const targetPage = document.getElementById(pageId);

    if (!targetPage) {
        console.error("Page not found:", pageId);
        return;
    }

    // Show selected page only
    document.querySelectorAll(".page").forEach(page => {
        page.classList.toggle("active", page.id === pageId);
    });

    // Update navigation
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === pageId
        );
    });

    // Close login modal
    $("loginModal").classList.add("hidden");

    // Refresh dashboard counts
    if (pageId === "dashboard") {
        updateCounts();
    }

    // Refresh question list
    if (pageId === "myQuestions") {
        renderQuestions();
    }

    // Refresh notes list
    if (pageId === "myNotes") {
        renderNotes();
    }

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ======================================
// NAVIGATION BUTTONS
// ======================================

document.addEventListener("click", event => {

    const pageButton = event.target.closest("[data-page]");
    const goButton = event.target.closest("[data-go]");

    if (pageButton) {
        event.preventDefault();
        showPage(pageButton.dataset.page);
    }

    if (goButton) {
        event.preventDefault();
        showPage(goButton.dataset.go);
    }
});

// ======================================
// DASHBOARD COUNTS
// ======================================

function updateCounts() {

    $("questionCount").textContent =
        getData("mindsetQuestions").length;

    $("noteCount").textContent =
        getData("mindsetNotes").length;
}

// ======================================
// QUESTION TYPE
// ======================================

function getQuestionType() {
    return document.querySelector(
        'input[name="qtype"]:checked'
    ).value;
}

function updateChoices() {

    $("choicesWrap").classList.toggle(
        "hidden",
        getQuestionType() !== "multiple"
    );
}

document.querySelectorAll('input[name="qtype"]').forEach(input => {

    input.addEventListener("change", updateChoices);

});

// ======================================
// CREATE / EDIT QUESTION
// ======================================

function openQuestionForm(id = "") {

    editingQuestionId = id;

    const questions = getData("mindsetQuestions");

    const question = questions.find(item => item.id === id);

    $("questionHeading").innerHTML = question
        ? 'Edit Question<span>.</span>'
        : 'Create Question<span>.</span>';

    $("questionText").value = question?.question || "";

    $("correctAnswer").value = question?.answer || "";

    document.querySelectorAll(".choice").forEach((input, index) => {

        input.value = question?.choices?.[index] || "";

    });

    document.querySelector(
        `input[name="qtype"][value="${question?.type || "multiple"}"]`
    ).checked = true;

    $("questionMessage").textContent = "";

    updateChoices();

    showPage("createQuestion");
}

// ======================================
// RESET QUESTION FORM
// ======================================

function resetQuestionForm() {

    editingQuestionId = "";

    $("questionHeading").innerHTML =
        'Create Question<span>.</span>';

    $("questionText").value = "";

    $("correctAnswer").value = "";

    document.querySelectorAll(".choice").forEach(input => {
        input.value = "";
    });

    document.querySelector(
        'input[name="qtype"][value="multiple"]'
    ).checked = true;

    $("questionMessage").textContent = "";

    updateChoices();
}

// ======================================
// SAVE QUESTION
// ======================================

$("saveQuestion").addEventListener("click", () => {

    const questionText = $("questionText").value.trim();

    const type = getQuestionType();

    const choices = [...document.querySelectorAll(".choice")]
        .map(input => input.value.trim());

    const answer = $("correctAnswer").value.trim();

    if (!questionText || !answer) {

        $("questionMessage").textContent =
            "Please complete your question and correct answer.";

        return;
    }

    if (type === "multiple" && choices.some(choice => !choice)) {

        $("questionMessage").textContent =
            "Please complete all four answer choices.";

        return;
    }

    if (type === "multiple") {

        const answerLetter = answer.toUpperCase();

        const validLetter = ["A", "B", "C", "D"].includes(answerLetter);

        const validText = choices.some(choice =>
            normalize(choice) === normalize(answer)
        );

        if (!validLetter && !validText) {

            $("questionMessage").textContent =
                "Enter A, B, C, D, or the exact text of a choice.";

            return;
        }
    }

    const list = getData("mindsetQuestions");

    const newQuestion = {

        id: editingQuestionId || Date.now().toString(),

        question: questionText,

        type: type,

        choices: type === "multiple" ? choices : [],

        answer: answer

    };

    const index = list.findIndex(
        item => item.id === editingQuestionId
    );

    if (index !== -1) {

        list[index] = newQuestion;

    } else {

        list.unshift(newQuestion);

    }

    saveData("mindsetQuestions", list);

    resetQuestionForm();

    updateCounts();

    renderQuestions();

    showAlert(
        "Your question has been saved successfully!",
        "Question Saved!",
        "✓"
    );

    showPage("myQuestions");

});

// ======================================
// MY QUESTIONS
// ======================================

function renderQuestions() {

    const questions = getData("mindsetQuestions");

    if (questions.length === 0) {

        $("questionsList").innerHTML = `
            <div class="empty">
                No questions saved yet.
                Create your first question!
            </div>
        `;

        return;
    }

    $("questionsList").innerHTML = questions.map((question, index) => {

        const choices = Array.isArray(question.choices)
            ? question.choices
            : [];

        return `
            <article class="saved-item question-item">

                <div class="question-info">

                    <h3>
                        ${index + 1}. ${escapeHTML(question.question)}
                    </h3>

                    <p>
                        Type:
                        ${question.type === "multiple"
                            ? "Multiple Choice"
                            : "Identification"}
                    </p>

                    <p>
                        Correct Answer:
                        ${escapeHTML(question.answer)}
                    </p>

                    ${choices.length ? `
                        <p>
                            Choices:
                            ${choices.map(choice => escapeHTML(choice)).join(" | ")}
                        </p>
                    ` : ""}

                </div>

                <div class="item-actions">

                    <button class="mini-btn"
                        data-edit-question="${escapeHTML(question.id)}">
                        Edit
                    </button>

                    <button class="mini-btn delete"
                        data-delete-question="${escapeHTML(question.id)}">
                        Delete
                    </button>

                </div>

            </article>
        `;

    }).join("");
}

// ======================================
// EDIT AND DELETE QUESTIONS
// ======================================

$("questionsList").addEventListener("click", event => {

    const editButton = event.target.closest("[data-edit-question]");

    const deleteButton = event.target.closest("[data-delete-question]");

    if (editButton) {

        openQuestionForm(editButton.dataset.editQuestion);

    }

    if (deleteButton) {

        const id = deleteButton.dataset.deleteQuestion;

        showConfirm(
            "Are you sure you want to delete this question?",

            () => {

                const list = getData("mindsetQuestions")
                    .filter(question => question.id !== id);

                saveData("mindsetQuestions", list);

                renderQuestions();

                updateCounts();

                showAlert(
                    "The question has been deleted successfully!",
                    "Question Deleted!",
                    "✓"
                );

            },

            "Delete Question?"
        );
    }

});

// ======================================
// NOTES - CREATE / EDIT
// ======================================

function openNoteForm(id = "") {

    editingNoteId = id;

    const notes = getData("mindsetNotes");

    const note = notes.find(item => item.id === id);

    $("noteHeading").innerHTML = note
        ? 'Edit Note<span>.</span>'
        : 'Note Something<span>.</span>';

    $("noteTitle").value = note?.title || "";

    $("noteBody").value = note?.body || "";

    $("noteMessage").textContent = "";

    showPage("notes");
}

// ======================================
// RESET NOTE FORM
// ======================================

function resetNoteForm() {

    editingNoteId = "";

    $("noteHeading").innerHTML =
        'Note Something<span>.</span>';

    $("noteTitle").value = "";

    $("noteBody").value = "";

    $("noteMessage").textContent = "";
}

// ======================================
// SAVE NOTE
// ======================================

$("saveNote").addEventListener("click", () => {

    const title = $("noteTitle").value.trim();

    const body = $("noteBody").value.trim();

    if (!title && !body) {

        $("noteMessage").textContent =
            "Please write something first.";

        return;
    }

    const list = getData("mindsetNotes");

    const isEditing = Boolean(editingNoteId);

    if (editingNoteId) {

        const index = list.findIndex(
            note => note.id === editingNoteId
        );

        if (index !== -1) {

            list[index].title = title || "Untitled Note";

            list[index].body = body;

        }

    } else {

        list.unshift({

            id: Date.now().toString(),

            title: title || "Untitled Note",

            body: body

        });

    }

    saveData("mindsetNotes", list);

    resetNoteForm();

    updateCounts();

    renderNotes();

    showAlert(
        isEditing
            ? "Your note has been updated successfully!"
            : "Your note has been saved successfully!",

        isEditing ? "Note Updated!" : "Note Saved!",

        "✓"
    );

    showPage("myNotes");

});

// ======================================
// DELETE NOTE FROM EDITOR
// ======================================

$("deleteNote").addEventListener("click", () => {

    if (!editingNoteId) {

        showAlert(
            "There is no saved note to delete.",
            "No Saved Note",
            "!"
        );

        return;
    }

    showConfirm(
        "Are you sure you want to delete this note?",

        () => {

            const list = getData("mindsetNotes")
                .filter(note => note.id !== editingNoteId);

            saveData("mindsetNotes", list);

            resetNoteForm();

            updateCounts();

            renderNotes();

            showPage("myNotes");

            showAlert(
                "Your note has been deleted successfully!",
                "Note Deleted!",
                "✓"
            );

        },

        "Delete Note?"
    );

});

// ======================================
// NEW NOTE
// ======================================

$("clearNote").addEventListener("click", () => {

    resetNoteForm();

    $("noteMessage").textContent =
        "Ready for a new note.";

});

// ======================================
// MY NOTES
// ======================================

function renderNotes() {

    const notes = getData("mindsetNotes");

    if (notes.length === 0) {

        $("notesList").innerHTML = `
            <div class="empty">
                You don't have any notes yet.
                Click Add Note to get started.
            </div>
        `;

        return;
    }

    $("notesList").innerHTML = notes.map(note => `

        <article class="saved-item">

            <div>

                <h3>${escapeHTML(note.title)}</h3>

                <p>${escapeHTML(note.body)}</p>

            </div>

            <div class="item-actions">

                <button class="mini-btn"
                    data-edit-note="${escapeHTML(note.id)}">
                    Edit
                </button>

                <button class="mini-btn delete"
                    data-delete-note="${escapeHTML(note.id)}">
                    Delete
                </button>

            </div>

        </article>

    `).join("");

}

// ======================================
// EDIT AND DELETE NOTES
// ======================================

$("notesList").addEventListener("click", event => {

    const editButton = event.target.closest("[data-edit-note]");

    const deleteButton = event.target.closest("[data-delete-note]");

    if (editButton) {

        openNoteForm(editButton.dataset.editNote);

    }

    if (deleteButton) {

        const id = deleteButton.dataset.deleteNote;

        showConfirm(
            "Are you sure you want to delete this note?",

            () => {

                const list = getData("mindsetNotes")
                    .filter(note => note.id !== id);

                saveData("mindsetNotes", list);

                renderNotes();

                updateCounts();

                showAlert(
                    "Your note has been deleted successfully!",
                    "Note Deleted!",
                    "✓"
                );

            },

            "Delete Note?"
        );

    }

});

// ======================================
// START QUIZ
// ======================================

function startQuiz() {

    const questions = getData("mindsetQuestions");

    if (questions.length === 0) {

        showAlert(
            "Please create questions before starting a quiz.",
            "No Questions Available",
            "!"
        );

        return;
    }

    quizQuestions = [...questions].sort(
        () => Math.random() - 0.5
    );

    quizIndex = 0;

    quizResults = [];

    answered = false;

    renderQuiz();

    showPage("quiz");

}

// ======================================
// DISPLAY QUIZ QUESTION
// ======================================

function renderQuiz() {

    const question = quizQuestions[quizIndex];

    if (!question) return;

    answered = false;

    $("quizQuestion").textContent = question.question;

    $("quizMessage").textContent = "";

    $("quizMessage").style.color = "";

    $("checkAnswer").disabled = false;

    $("nextQuestion").disabled = true;

    $("nextQuestion").textContent =
        quizIndex === quizQuestions.length - 1
            ? "See Results →"
            : "Next Question →";

    $("progressLabel").textContent =
        `QUESTION ${quizIndex + 1}`;

    $("progressCount").textContent =
        `${quizIndex + 1} / ${quizQuestions.length}`;

    const progress =
        ((quizIndex + 1) / quizQuestions.length) * 100;

    $("progressBar").style.width = `${progress}%`;

    $("typedAnswer").value = "";

    if (question.type === "multiple") {

        $("identifyWrap").classList.add("hidden");

        $("quizChoices").classList.remove("hidden");

        $("quizChoices").innerHTML = question.choices.map(
            (choice, index) => `

                <label class="quiz-choice">

                    <input
                        type="radio"
                        name="quizChoice"
                        value="${escapeHTML(choice)}">

                    <b>${String.fromCharCode(65 + index)}.</b>

                    ${escapeHTML(choice)}

                </label>

            `
        ).join("");

    } else {

        $("quizChoices").classList.add("hidden");

        $("identifyWrap").classList.remove("hidden");

    }

}

// ======================================
// CHECK ANSWER
// ======================================

function checkQuizAnswer() {

    if (answered) return;

    const question = quizQuestions[quizIndex];

    let selectedAnswer = "";

    if (question.type === "multiple") {

        const selected = document.querySelector(
            'input[name="quizChoice"]:checked'
        );

        if (!selected) {

            $("quizMessage").textContent =
                "Please select your answer first.";

            return;
        }

        selectedAnswer = selected.value;

    } else {

        selectedAnswer = $("typedAnswer").value.trim();

        if (!selectedAnswer) {

            $("quizMessage").textContent =
                "Please type your answer first.";

            return;
        }

    }

    const answerIndex = "ABCD".indexOf(
        question.answer.trim().toUpperCase()
    );

    const correctAnswer = answerIndex >= 0
        ? question.choices[answerIndex]
        : question.answer;

    const isCorrect =
        normalize(selectedAnswer) === normalize(question.answer) ||
        normalize(selectedAnswer) === normalize(correctAnswer);

    quizResults.push({

        question: question.question,

        selected: selectedAnswer,

        correct: correctAnswer,

        isCorrect: isCorrect

    });

    answered = true;

    if (isCorrect) {

        $("quizMessage").textContent =
            "Correct! Well done!";

        $("quizMessage").style.color = "#24834b";

    } else {

        $("quizMessage").textContent =
            "Incorrect. Check the correct answer in your results.";

        $("quizMessage").style.color = "#c94b3e";

    }

    if (question.type === "multiple") {

        document.querySelectorAll(".quiz-choice").forEach(label => {

            const input = label.querySelector("input");

            if (
                normalize(input.value) === normalize(correctAnswer)
            ) {

                label.classList.add("correct-answer");

            }

            if (
                input.checked &&
                normalize(input.value) !== normalize(correctAnswer)
            ) {

                label.classList.add("wrong-answer");

            }

        });

    }

    $("checkAnswer").disabled = true;

    $("nextQuestion").disabled = false;

}

$("checkAnswer").addEventListener("click", checkQuizAnswer);

// ======================================
// NEXT QUESTION / RESULTS
// ======================================

$("nextQuestion").addEventListener("click", () => {

    if (!answered) return;

    if (quizIndex < quizQuestions.length - 1) {

        quizIndex++;

        renderQuiz();

    } else {

        renderResults();

        showPage("result");

    }

});

// ======================================
// QUIZ RESULTS
// ======================================

function renderResults() {

    const correctCount = quizResults.filter(
        result => result.isCorrect
    ).length;

    const wrongCount = quizResults.length - correctCount;

    $("score").textContent = correctCount;

    $("scoreOutOf").textContent =
        ` / ${quizResults.length}`;

    $("correct").textContent = correctCount;

    $("wrong").textContent = wrongCount;

    if (quizResults.length === 0) {

        $("reviewList").innerHTML = `
            <div class="empty">
                No quiz results found.
            </div>
        `;

        return;
    }

    $("reviewList").innerHTML = quizResults.map(
        (result, index) => `

            <article class="review-item">

                <h3>
                    ${index + 1}. ${escapeHTML(result.question)}
                </h3>

                <p class="${
                    result.isCorrect
                        ? "right-answer"
                        : "wrong-answer-text"
                }">

                    Your Answer:
                    ${escapeHTML(result.selected)}

                </p>

                <p class="right-answer">

                    Correct Answer:
                    ${escapeHTML(result.correct)}

                </p>

            </article>

        `
    ).join("");

}

// ======================================
// ALL ACTION BUTTONS
// ======================================

document.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;

    if (action === "create-question") {

        resetQuestionForm();

        openQuestionForm();

    }

    if (action === "new-note") {

        resetNoteForm();

        showPage("notes");

    }

    if (action === "start-quiz") {

        startQuiz();

    }

});

// ======================================
// INITIALIZE WEBSITE
// ======================================

updateCounts();

renderQuestions();

renderNotes();

updateChoices();

// Open Dashboard automatically in app.html
showPage("dashboard");
