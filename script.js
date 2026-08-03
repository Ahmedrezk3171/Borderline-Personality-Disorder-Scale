let index = 0;
const answers = [];

const welcomePage = document.getElementById("welcomePage");
const testPage = document.getElementById("testPage");
const resultSection = document.getElementById("resultSection");

const startBtn = document.getElementById("startTestBtn");

const qNum = document.getElementById("qNum");
const qTitle = document.getElementById("qTitle");
const choicesEl = document.getElementById("choices");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");

const resultCircle = document.getElementById("resultCircle");


const reverseQuestions = [
  12,
  18,
  29,
  34,
  53,
  66
];


function showPage(page){

  welcomePage.style.display = "none";
  testPage.style.display = "none";
  resultSection.style.display = "none";

  document.getElementById(page).style.display = "flex";

}


startBtn.onclick = () => {

  showPage("testPage");

  showQuestion(0);

};


function renderChoices(selected){

  choicesEl.innerHTML = "";

  const labels = [
    "لا يوجد",
    "خفيف",
    "متوسط",
    "شديد",
    "متطرف"
  ];


  for(let i = 1; i <= 5; i++){

    const div = document.createElement("div");

    div.className =
      "choice" + (selected === i ? " selected" : "");


    div.innerText = labels[i-1];


    div.onclick = () => {

      answers[index] = i;

      renderChoices(i);


      setTimeout(()=>{

        if(index < questions.length - 1){

          showQuestion(index + 1);

        }else{

          showResult();

        }

      },200);

    };


    choicesEl.appendChild(div);

  }

}


function showQuestion(i){

  index = i;

  qNum.textContent = i + 1;


  qTitle.textContent =
    questions[i].replace(/^\d+\.\s*/,"");


  progressBar.style.width =
    ((i + 1) / questions.length) * 100 + "%";


  renderChoices(answers[i]);

}



prevBtn.onclick = ()=>{

  if(index > 0){

    showQuestion(index - 1);

  }

};



nextBtn.onclick = ()=>{


  if(!answers[index]){

    alert("من فضلك اختر إجابة أولاً");

    return;

  }


  if(index < questions.length - 1){

    showQuestion(index + 1);

  }else{

    showResult();

  }

};



function reverseScore(score){

  return 6 - score;

}



function getResultLevel(score){


  if(score <= 67){

    return {

      level:"لا يصنف ضمن سمات الشخصية",

      text:
      "الدرجة تقع ضمن النطاق الذي لا يصنف ضمن سمات الشخصية الحدية."

    };

  }


  if(score <= 134){

    return {

      level:"سمات بسيطة",

      text:
      "توجد بعض السمات البسيطة التي تحتاج إلى المتابعة حسب الحالة."

    };

  }



  if(score <= 201){

    return {

      level:"سمات متوسطة",

      text:
      "توجد سمات متوسطة وقد تحتاج إلى تقييم نفسي أكثر تفصيلاً."

    };

  }



  if(score <= 268){

    return {

      level:"سمات شديدة",

      text:
      "توجد سمات شديدة وقد تنطبق بعض سمات الشخصية الحدية، ويُنصح بالتقييم والعلاج المناسب."

    };

  }



  return {

    level:"سمات متطرفة",

    text:
    "توجد سمات مرتفعة جدًا وتتطلب تقييمًا متخصصًا ووضع خطة علاجية مناسبة."

  };


}



function showResult(){


  showPage("resultSection");


  let totalScore = 0;



  answers.forEach((answer,i)=>{


    let score = answer || 0;


    if(reverseQuestions.includes(i + 1)){

      score = reverseScore(score);

    }


    totalScore += score;


  });



  const percent =
    Math.round((totalScore / 335) * 100);



  const result =
    getResultLevel(totalScore);



  document.getElementById("resultCircle").textContent =
    percent + "%";



  document.getElementById("rawScore").textContent =
    totalScore;



  document.getElementById("resultLevel").textContent =
    result.level;



  document.getElementById("resultDescription").textContent =
    result.text;


}




document.getElementById("restartBtn").onclick = ()=>{


  index = 0;

  answers.length = 0;


  showPage("welcomePage");


};



document.getElementById("pdfBtn").onclick = ()=>{

  window.print();

};
