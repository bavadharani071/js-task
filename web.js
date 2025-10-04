let userData = {};
let questions = [];

function registerUser() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const error = document.getElementById("regError");

  try {
    if (!name || !email || isNaN(age)) throw "All fields are required.";
    if (age < 12) throw "Age must be at least 12.";

    userData = { name, email, age };
    
    generateQuiz();
    document.getElementById("registration").style.display = "none";
    document.getElementById("quiz").style.display = "block";
  } catch (err) {
    error.textContent = err;
  }
}

function generateQuiz() {
  const quizForm = document.getElementById("quizForm");
  quizForm.innerHTML = "";
  questions = [];

  for (let i = 1; i <= 3; i++) {
    const num1 = Math.floor(Math.random() * 10 + 1);
    const num2 = Math.floor(Math.random() * 10 + 1);
    const correct = num1 + num2;
    const options = [
      correct,
      correct + 1,
      correct - 1,
      correct + 2
    ].sort(() => Math.random() - 0.5);

    questions.push({ question: `Q${i}: ${num1} + ${num2} = ?`, correct });

    const qDiv = document.createElement("div");
    qDiv.innerHTML = `<p>${questions[i - 1].question}</p>`;
    options.forEach((opt, idx) => {
      qDiv.innerHTML += `
        <label>
          <input type="radio" name="q${i}" value="${opt}" />
          ${opt}
        </label><br/>
      `;
    });
    quizForm.appendChild(qDiv);
  }
}

function submitQuiz() {
  const loading = document.getElementById("loading");
  loading.textContent = "Calculating result...";

  new Promise((resolve) => {
    setTimeout(() => {
      let score = 0;
      questions.forEach((q, i) => {
        const selected = document.querySelector(`input[name="q${i + 1}"]:checked`);
        if (selected && parseInt(selected.value) === q.correct) score++;
      });

      const percentage = (score / questions.length) * 100;
      let grade = "D";
      if (percentage >= 90) grade = "A";
      else if (percentage >= 75) grade = "B";
      else if (percentage >= 50) grade = "C";

      const timestamp = new Date().toLocaleString();
      const resultData = {
        ...userData,
        score,
        percentage: `${percentage}%`,
        grade,
        timestamp
      };

      displayResult(resultData);
      resolve();
    }, Math.floor(Math.random() * 1000) + 2000); 
  });
}

function displayResult(data) {
  document.getElementById("quiz").style.display = "none";
  document.getElementById("result").style.display = "block";
  document.getElementById("loading").textContent = "";

  document.getElementById("summary").innerHTML = `
    Name: ${data.name}<br/>
    Email: ${data.email}<br/>
    Age: ${data.age}<br/>
    Score: ${data.score}/3<br/>
    Percentage: ${data.percentage}<br/>
    Grade: ${data.grade}<br/>
    Timestamp: ${data.timestamp}
  `;

  document.getElementById("jsonDisplay").textContent = JSON.stringify(data, null, 2);
}