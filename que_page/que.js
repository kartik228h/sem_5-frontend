
const questions = [
    {
        id: 1,
        question: "Create an object containing name, age and city.",
        answer: `const user = { name: "Kartik", age: 20, city: "Delhi" };
console.log(user);`
    },
    {
        id: 2,
        question: "Access the name property of an object.",
        answer: `const user = { name: "Rahul", age: 22 };
console.log(user.name);`
    },
    {
        id: 3,
        question: "Access object properties using bracket notation.",
        answer: `const user = { name: "Aman" };
console.log(user["name"]);`
    },
    {
        id: 4,
        question: "Add a new property to an object.",
        answer: `const user = { name: "Kartik" };
user.city = "Delhi";
console.log(user);`
    },
    {
        id: 5,
        question: "Update an existing property.",
        answer: `const user = { age: 20 };
user.age = 21;
console.log(user);`
    },
    {
        id: 6,
        question: "Delete a property from an object.",
        answer: `const user = { name: "Aman", age: 20 };
delete user.age;
console.log(user);`
    },
    {
        id: 7,
        question: "Check whether a property exists.",
        answer: `const user = { name: "Kartik" };
console.log("name" in user);`
    },
    {
        id: 8,
        question: "Print all keys of an object.",
        answer: `const obj = { a: 10, b: 20, c: 30 };
console.log(Object.keys(obj));`
    },
    {
        id: 9,
        question: "Print all values of an object.",
        answer: `const obj = { a: 10, b: 20, c: 30 };
console.log(Object.values(obj));`
    },
    {
        id: 10,
        question: "Print all entries of an object.",
        answer: `const obj = { a: 10, b: 20 };
console.log(Object.entries(obj));`
    },
    {
        id: 11,
        question: "Find the total number of properties.",
        answer: `const obj = { a: 10, b: 20, c: 30 };
console.log(Object.keys(obj).length);`
    },
    {
        id: 12,
        question: "Merge two objects.",
        answer: `const a = { x: 10 };
const b = { y: 20 };
const result = { ...a, ...b };
console.log(result);`
    },
    {
        id: 13,
        question: "Copy an object using spread operator.",
        answer: `const obj1 = { name: "Kartik", age: 20 };
const obj2 = { ...obj1 };
console.log(obj2);`
    },
    {
        id: 14,
        question: "Check whether an object is empty.",
        answer: `const obj = {};
console.log(Object.keys(obj).length === 0);`
    },
    {
        id: 15,
        question: "Create an object using dynamic keys.",
        answer: `const key = "name";
const obj = { [key]: "Kartik" };
console.log(obj);`
    },
    {
        id: 16,
        question: "Create a method inside an object.",
        answer: `const user = {
    name: "Kartik",
    greet() {
        return "Hello " + this.name;
    }
};
console.log(user.greet());`
    },
    {
        id: 17,
        question: "Use this keyword to access object properties.",
        answer: `const student = {
    name: "Rahul",
    marks: 90,
    show() {
        console.log(this.name, this.marks);
    }
};
student.show();`
    },
    {
        id: 18,
        question: "Find the sum of all numeric values in an object.",
        answer: `const obj = { a: 10, b: 20, c: 30 };
let sum = 0;
for (let key in obj) {
    if (typeof obj[key] === "number") {
        sum += obj[key];
    }
}
console.log(sum);`
    },
    {
        id: 19,
        question: "Find the maximum value in an object.",
        answer: `const obj = { a: 10, b: 50, c: 30 };
console.log(Math.max(...Object.values(obj)));`
    },
    {
        id: 20,
        question: "Find the minimum value in an object.",
        answer: `const obj = { a: 10, b: 50, c: 30 };
console.log(Math.min(...Object.values(obj)));`
    },
    {
        id: 21,
        question: "Count properties having numeric values.",
        answer: `const obj = { a: 10, b: "hello", c: 30 };
let count = 0;
for (let key in obj) {
    if (typeof obj[key] === "number") count++;
}
console.log(count);`
    },
    {
        id: 22,
        question: "Filter object values greater than 20.",
        answer: `const obj = { a: 10, b: 30, c: 50 };
const result = Object.fromEntries(
    Object.entries(obj).filter(([key, value]) => value > 20)
);
console.log(result);`
    },
    {
        id: 23,
        question: "Convert all string values into uppercase.",
        answer: `const obj = { a: "hello", b: "world" };
const result = {};
for (let key in obj) {
    result[key] = typeof obj[key] === "string"
        ? obj[key].toUpperCase()
        : obj[key];
}
console.log(result);`
    },
    {
        id: 24,
        question: "Swap keys and values of an object.",
        answer: `const obj = { a: "apple", b: "banana" };
const result = {};
for (let key in obj) {
    result[obj[key]] = key;
}
console.log(result);`
    },
    {
        id: 25,
        question: "Count character frequency using an object.",
        answer: `const str = "banana";
const freq = {};
for (let ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
}
console.log(freq);`
    },
    {
        id: 26,
        question: "Find the most frequent character in a string.",
        answer: `const str = "banana";
const freq = {};
for (let ch of str) {
    freq[ch] = (freq[ch] || 0) + 1;
}
let maxChar = "";
let maxCount = 0;
for (let key in freq) {
    if (freq[key] > maxCount) {
        maxCount = freq[key];
        maxChar = key;
    }
}
console.log(maxChar);`
    },
    {
        id: 27,
        question: "Group an array of students by their age.",
        answer: `const students = [
    { name: "A", age: 20 },
    { name: "B", age: 21 },
    { name: "C", age: 20 }
];
const result = {};
for (let student of students) {
    const age = student.age;
    if (!result[age]) result[age] = [];
    result[age].push(student);
}
console.log(result);`
    },
    {
        id: 28,
        question: "Find a student having marks greater than 80.",
        answer: `const students = [
    { name: "A", marks: 90 },
    { name: "B", marks: 70 },
    { name: "C", marks: 85 }
];
const result = students.filter(s => s.marks > 80);
console.log(result);`
    },
    {
        id: 29,
        question: "Find the student with the highest marks.",
        answer: `const students = [
    { name: "A", marks: 80 },
    { name: "B", marks: 95 },
    { name: "C", marks: 75 }
];
const result = students.reduce((max, s) =>
    s.marks > max.marks ? s : max
);
console.log(result);`
    },
    {
        id: 30,
        question: "Calculate the average marks of students.",
        answer: `const students = [
    { name: "A", marks: 80 },
    { name: "B", marks: 90 },
    { name: "C", marks: 70 }
];
const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log(total / students.length);`
    },
    {
        id: 31,
        question: "Sort an array of objects by age.",
        answer: `const users = [
    { name: "A", age: 25 },
    { name: "B", age: 20 },
    { name: "C", age: 30 }
];
users.sort((a, b) => a.age - b.age);
console.log(users);`
    },
    {
        id: 32,
        question: "Find an object in an array using id.",
        answer: `const users = [
    { id: 1, name: "A" },
    { id: 2, name: "B" },
    { id: 3, name: "C" }
];
const result = users.find(user => user.id === 2);
console.log(result);`
    },
    {
        id: 33,
        question: "Remove an object from an array using id.",
        answer: `const users = [
    { id: 1, name: "A" },
    { id: 2, name: "B" },
    { id: 3, name: "C" }
];
const result = users.filter(user => user.id !== 2);
console.log(result);`
    },
    {
        id: 34,
        question: "Update an object inside an array using id.",
        answer: `const users = [
    { id: 1, name: "A" },
    { id: 2, name: "B" }
];
const result = users.map(user =>
    user.id === 2 ? { ...user, name: "Rahul" } : user
);
console.log(result);`
    },
    {
        id: 35,
        question: "Find duplicate values in an object.",
        answer: `const obj = { a: 10, b: 20, c: 10, d: 30 };
const values = Object.values(obj);
const duplicates = values.filter((v, i) =>
    values.indexOf(v) !== i
);
console.log([...new Set(duplicates)]);`
    },
    {
        id: 36,
        question: "Convert an array of key-value pairs into an object.",
        answer: `const arr = [["name", "Kartik"], ["age", 20]];
const obj = Object.fromEntries(arr);
console.log(obj);`
    },
    {
        id: 37,
        question: "Convert an object into a JSON string.",
        answer: `const obj = { name: "Kartik", age: 20 };
const json = JSON.stringify(obj);
console.log(json);`
    },
    {
        id: 38,
        question: "Convert a JSON string into an object.",
        answer: `const json = '{"name":"Kartik","age":20}';
const obj = JSON.parse(json);
console.log(obj);`
    },
    {
        id: 39,
        question: "Compare two objects based on their properties.",
        answer: `const a = { name: "Kartik", age: 20 };
const b = { name: "Kartik", age: 20 };
const result = Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every(key =>
        Object.hasOwn(b, key) && a[key] === b[key]
    );
console.log(result);`
    },
    {
        id: 40,
        question: "Prevent adding new properties to an object.",
        answer: `const obj = { name: "Kartik" };
Object.preventExtensions(obj);
obj.age = 20;
console.log(obj);`
    },
    {
        id: 41,
        question: "Create a nested object and access its inner property.",
        answer: `const user = {
    name: "Kartik",
    address: {
        city: "Delhi",
        pin: 110001
    }
};
console.log(user.address.city);`
    },
    {
        id: 42,
        question: "Access nested properties safely using optional chaining.",
        answer: `const user = { name: "Kartik" };
console.log(user.address?.city);`
    },
    {
        id: 43,
        question: "Merge two nested objects.",
        answer: `const a = { user: { name: "A", age: 20 } };
const b = { user: { city: "Delhi" } };
const result = {
    ...a,
    user: { ...a.user, ...b.user }
};
console.log(result);`
    },
    {
        id: 44,
        question: "Create a deep copy of an object using structuredClone.",
        answer: `const obj = {
    name: "Kartik",
    address: { city: "Delhi" }
};
const copy = structuredClone(obj);
copy.address.city = "Mumbai";
console.log(obj.address.city);
console.log(copy.address.city);`
    },
    {
        id: 45,
        question: "Find whether two objects have the same keys.",
        answer: `const a = { x: 10, y: 20 };
const b = { x: 30, y: 40 };
const result = Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every(key => Object.hasOwn(b, key));
console.log(result);`
    },
    {
        id: 46,
        question: "Group employees by department.",
        answer: `const employees = [
    { name: "A", dept: "IT" },
    { name: "B", dept: "HR" },
    { name: "C", dept: "IT" }
];
const result = Object.groupBy(employees, e => e.dept);
console.log(result);`
    },
    {
        id: 47,
        question: "Calculate the total salary of each department.",
        answer: `const employees = [
    { name: "A", dept: "IT", salary: 30000 },
    { name: "B", dept: "HR", salary: 25000 },
    { name: "C", dept: "IT", salary: 40000 }
];
const result = {};
for (let e of employees) {
    result[e.dept] = (result[e.dept] || 0) + e.salary;
}
console.log(result);`
    },
    {
        id: 48,
        question: "Find common properties with equal values in two objects.",
        answer: `const a = { x: 10, y: 20, z: 30 };
const b = { x: 10, y: 50, z: 30 };
const result = {};
for (let key in a) {
    if (Object.hasOwn(b, key) && a[key] === b[key]) {
        result[key] = a[key];
    }
}
console.log(result);`
    },
    {
        id: 49,
        question: "Create a function that counts properties recursively in nested objects.",
        answer: `function countProperties(obj) {
    let count = 0;
    for (let key in obj) {
        count++;
        if (obj[key] !== null && typeof obj[key] === "object") {
            count += countProperties(obj[key]);
        }
    }
    return count;
}
const obj = {
    name: "Kartik",
    address: { city: "Delhi", pin: 110001 }
};
console.log(countProperties(obj));`
    },
    {
        id: 50,
        question: "Flatten a nested object into dot-separated keys.",
        answer: `function flattenObject(obj, prefix = "", result = {}) {
    for (let key in obj) {
        const newKey = prefix ? prefix + "." + key : key;
        if (
            obj[key] !== null &&
            typeof obj[key] === "object" &&
            !Array.isArray(obj[key])
        ) {
            flattenObject(obj[key], newKey, result);
        } else {
            result[newKey] = obj[key];
        }
    }
    return result;
}
const obj = {
    user: {
        name: "Kartik",
        address: { city: "Delhi" }
    }
};
console.log(flattenObject(obj));`
    }
];

const quizSize = 10;
const quizDurationSeconds = 10 * 60;

function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
}

const selectedQuestions = shuffle(questions).slice(0, quizSize);
const optionSets = selectedQuestions.map(question => {
    const distractors = shuffle(
        questions
            .filter(candidate => candidate.id !== question.id)
            .map(candidate => candidate.answer)
    ).slice(0, 3);
    return shuffle([question.answer, ...distractors]);
});
const answers = new Array(selectedQuestions.length).fill(null);

const timerElement = document.querySelector("#timer");
const questionCountElement = document.querySelector("#question-count");
const answeredCountElement = document.querySelector("#answered-count");
const progressTrack = document.querySelector(".progress-track");
const progressBar = document.querySelector("#progress-bar");
const questionTextElement = document.querySelector("#question-text");
const optionsList = document.querySelector("#options-list");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const submitButton = document.querySelector("#submit-button");
const quizContent = document.querySelector("#quiz-content");
const resultPanel = document.querySelector("#result-panel");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");

let currentIndex = 0;
let remainingSeconds = quizDurationSeconds;
let quizFinished = false;

function renderQuestion() {
    const question = selectedQuestions[currentIndex];
    questionCountElement.textContent = `Question ${currentIndex + 1} of ${selectedQuestions.length}`;
    answeredCountElement.textContent =
        `${answers.filter(answer => answer !== null).length} answered`;
    questionTextElement.textContent = question.question;
    previousButton.disabled = currentIndex === 0;

    const progress = ((currentIndex + 1) / selectedQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));

    optionsList.replaceChildren();
    optionSets[currentIndex].forEach((option, optionIndex) => {
        const label = document.createElement("label");
        label.className = "answer-option";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = String(optionIndex);
        radio.checked = answers[currentIndex] === option;
        radio.setAttribute("aria-label", `Option ${String.fromCharCode(65 + optionIndex)}`);
        radio.addEventListener("change", () => {
            answers[currentIndex] = option;
            answeredCountElement.textContent =
                `${answers.filter(answer => answer !== null).length} answered`;
        });

        const code = document.createElement("pre");
        const codeContent = document.createElement("code");
        codeContent.textContent = option;
        code.append(codeContent);
        label.append(radio, code);
        optionsList.append(label);
    });
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

function updateTimer() {
    timerElement.textContent = formatTime(remainingSeconds);
    timerElement.classList.toggle("is-urgent", remainingSeconds <= 2 * 60);
}

function finishQuiz(isTimeUp = false) {
    if (quizFinished) return;

    quizFinished = true;
    window.clearInterval(timerInterval);
    quizContent.hidden = true;
    resultPanel.hidden = false;
    resultTitle.textContent = isTimeUp ? "Time is up!" : "Your answers are submitted";
    const answered = answers.filter(answer => answer !== null).length;
    const score = answers.filter(
        (answer, index) => answer === selectedQuestions[index].answer
    ).length;
    resultMessage.textContent =
        `You scored ${score} of ${selectedQuestions.length}. You answered ${answered} of ${selectedQuestions.length} questions.`;
}

previousButton.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuestion();
    }
});

nextButton.addEventListener("click", () => {
    if (currentIndex < selectedQuestions.length - 1) {
        currentIndex += 1;
        renderQuestion();
    }
});

submitButton.addEventListener("click", () => finishQuiz());

renderQuestion();
updateTimer();
const timerInterval = window.setInterval(() => {
    remainingSeconds -= 1;
    updateTimer();

    if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        updateTimer();
        finishQuiz(true);
    }
}, 1000);
