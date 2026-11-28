let currentQuestion_I = 0;
let score = 0;


const score_display = document.getElementById('score');
const ques_num = document.getElementById('ques-num');
const ques_display = document.getElementById('ques-display');
const options = document.querySelectorAll('.option-btn');
const nxt_btn = document.getElementById('next-btn');
const main_card = document.querySelector('.main-card');
const result_box = main_card.lastElementChild;

const questions = [
    {
        question: "Which HTML tag is used to link a JavaScript file?",
        options: ["<js>", "<script>", "<javascript>", "<link>"],
        correct: "<script>"
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["text-style", "font-weight", "font-size", "text-size"],
        correct: "font-size"
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: ["msg('Hello World')", "alertBox('Hello World')", "alert('Hello World')", "msgBox('Hello World')"],
        correct: "alert('Hello World')"
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["//", "/* */", "<!-- -->", "#"],
        correct: "//"
    },
    {
        question: "Which method selects an HTML element by its ID in JavaScript?",
        options: ["querySelectorAll()", "getElementByClass()", "getElementById()", "getId()"],
        correct: "getElementById()"
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: ["class", "styles", "font", "style"],
        correct: "style"
    },
    {
        question: "How do you declare a constant variable in JavaScript?",
        options: ["var", "let", "const", "constant"],
        correct: "const"
    },
    {
        question: "Which CSS property is used to change the background color of an element?",
        options: ["color", "bgcolor", "background-color", "bg-style"],
        correct: "background-color"
    },
    {
        question: "Which operator checks both value and data type in JavaScript?",
        options: ["==", "=", "===", "!="],
        correct: "==="
    },
    {
        question: "Which HTML tag is used to create an unordered list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        correct: "<ul>"
    }
];

const  DisplayScore = () =>{
    result_box.classList.remove('hide');
    main_card.firstElementChild.classList.add('hide');

    result_box.querySelector('#final-score').innerText = score;
    result_box.querySelector('#total-ques').innerText = questions.length;

    main_card.querySelector('#restart-btn').addEventListener('click', () => {
        location.reload();
    });

}

const loadQuestion = () => {
    ques_display.innerText = questions[currentQuestion_I].question;

    options.forEach((opt) => {
        if (opt.firstElementChild.id === 'opt1') {
            opt.firstElementChild.innerText = questions[currentQuestion_I].options[0];
        }
        else if (opt.firstElementChild.id === 'opt2') {
            opt.firstElementChild.innerText = questions[currentQuestion_I].options[1];
        }
        else if (opt.firstElementChild.id === 'opt3') {
            opt.firstElementChild.innerText = questions[currentQuestion_I].options[2];
        }
        else {
            opt.firstElementChild.innerText = questions[currentQuestion_I].options[3];
        }

        opt.classList.remove('correct', 'wrong');
        opt.disabled = false;
    });
    
    let curentIndex = currentQuestion_I + 1;
    
    ques_num.innerText = `${curentIndex} / ${questions.length}`;

    if(nxt_btn.disabled === false){  
        nxt_btn.disabled = true;
    }
    
}


nxt_btn.addEventListener('click', () => {
    currentQuestion_I++;

    if (currentQuestion_I < questions.length) {
        loadQuestion();
    }
    else {
        DisplayScore();
    }
});

options.forEach((opt) => {
    opt.addEventListener('click', () => {
        const correctAns = questions[currentQuestion_I].correct;

        if (opt.firstElementChild.innerText === correctAns) {
            opt.classList.add('correct');
            score++;
            score_display.innerText = score;
        } else {
            opt.classList.add('wrong');

        }
        
        options.forEach((opt) => {
            if(opt.firstElementChild.innerText === correctAns){
                opt.classList.add('correct');
            }
            else{
                opt.classList.add('wrong');
            }
        });

        console.log(opt.firstElementChild.innerText, correctAns) 
        
        options.forEach((btn) => btn.disabled = true);
        nxt_btn.disabled = false;
    });
});


document.addEventListener('DOMContentLoaded', () => {
    if (currentQuestion_I < questions.length) {

        loadQuestion();

    }
    else {
        DisplayScore();
    }
});
