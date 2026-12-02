let qaform = document.getElementById("qa-form")
let questioninput = document.getElementById("question-input")
let answerinput = document.getElementById("answer-input")
let categoryselect = document.getElementById("category-select")
let questionsList = document.getElementById("questions-list")
let searchInput = document.getElementById("search-input")
let categoryFilter = document.getElementById("category-filter")

let question = [
    {
        question: "What is HTML?",
        answer: "HTML is used to structured web-page.",
        category: "HTML"
    },

    {
        question: "What is Javascript?",
        answer: "JavaScript is used for backend connection and logical part of web-page.",
        category: "JavaScript"
    }
];
let savedData = localStorage.getItem("question");
let savedQuestions = JSON.parse(savedData);
console.log(savedQuestions);
console.log(typeof savedQuestions);
if (savedQuestions && Array.isArray(savedQuestions)) {
    question = savedQuestions;
}

function displayQuestions(questionArray) {
    questionsList.innerHTML = "";

    questionArray.forEach((item) => {
        let card = document.createElement("div");
        let heading = document.createElement("h3");
        let para = document.createElement("p");
        let category = document.createElement("p");
        let deleteBtn = document.createElement("button");
        
        heading.textContent = item.question;
        para.textContent = item.answer;
        category.textContent = item.category;
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
        let originalIndex = question.indexOf(item);
        question.splice(originalIndex, 1);
        localStorage.setItem("question", JSON.stringify(question));
        displayQuestions(question);
    });

        card.appendChild(heading);
        card.appendChild(para);
        card.appendChild(category);
        card.appendChild(deleteBtn);
        questionsList.appendChild(card);
        
    });
}

qaform.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("submit button clicked");
    if (!questioninput.value.trim() || !answerinput.value.trim()) {
        return;
    }
    let newQuestion = {
        question: questioninput.value,
        answer: answerinput.value,
        category: categoryselect.value
    };
    question.push(newQuestion);
    let data = JSON.stringify(question);
    localStorage.setItem("question", data);
    questioninput.value = "";
    answerinput.value = "";
    categoryselect.selectedIndex = 0;

    displayQuestions(question);
})

searchInput.addEventListener("input", () => {
    console.log(searchInput.value);
    let searchText = searchInput.value.toLowerCase();
    let filteredQuestions = question.filter((item) => {
        return item.question.toLowerCase().includes(searchText);
    });
    displayQuestions(filteredQuestions);
});

categoryFilter.addEventListener("change", () => {
    console.log(categoryFilter.value);
    let selectedCategory = categoryFilter.value;
    let filteredQuestions = question.filter((item) => {
        return item.category === selectedCategory;
    });
    displayQuestions(filteredQuestions);
});

displayQuestions(question);