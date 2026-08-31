document.addEventListener("DOMContentLoaded", function () { 
  const questionText = document.getElementById("questionText"); 
  const userAnswer = document.getElementById("userAnswer"); 
  const submitBtn = document.getElementById("submitBtn"); 
  const surveyQuestions = [ 
    "What is your favorite subject?", 
    "Which place do you want to visit?", 
    "What is your favorite hobby?", 
    "What is your dream job?", 
    "Who is your inspiration?", 
  ]; 
 
  let askedQuestions = []; 
  let questionCount = 0; 
 
  function showRandomQuestion() { 
    if (questionCount >= 5) { 
      questionText.textContent = "Survey Completed! Thank you for your time."; 
      userAnswer.style.display = "none"; 
      submitBtn.style.display = "none"; 
      return; 
    } 
 
 

 
    let randomIndex; 
    do { 
      randomIndex = Math.floor(Math.random() * surveyQuestions.length); 
    } while (askedQuestions.includes(randomIndex)); 
 
    askedQuestions.push(randomIndex); 
    questionText.textContent = surveyQuestions[randomIndex]; 
  } 
 
  submitBtn.addEventListener("click", () => { 
    const answer = userAnswer.value.trim(); 
    if (answer === "") { 
      alert("Please enter your answer before submitting!"); 
      return; 
    } 
    console.log("Submitted Answer:", answer); 
    userAnswer.value = ""; 
    questionCount++; 
    showRandomQuestion(); 
  }); 
  showRandomQuestion(); 
});