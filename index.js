var questionsArr = [
  {
    question: "The Earth revolves around the Sun.",
    answer: true
  },
  {
    question: "Penguins can fly.",
    answer: false
  },
  {
    question: "JavaScript is primarily used to make web pages interactive.",
    answer: true
  },
  {
    question: "The Pacific Ocean is smaller than the Atlantic Ocean.",
    answer: false
  },
  {
    question: "Water freezes at 0 degrees Celsius.",
    answer: true
  },
  {
    question: "Spiders have six legs.",
    answer: false
  }
];

function runQuiz() {
    var score = 0;

    for (var i = 0; i < questionsArr.length; i++) {
        var userAnswer = confirm(questionsArr[i].question);
        
        if (userAnswer === questionsArr[i].answer) {
            score++;
        }
    }

    var percentage = Math.round((score / questionsArr.length) * 100);

    alert("You scored " + percentage + "%");
} 