const content  = document.getElementById('contain');
document.getElementById('gridView').onclick = () => {
  content.className = "contain";
};

document.getElementById("listView").onclick = () => {
  content.className = "list-view";
};

// ------------------------------------------------
// pdf

function pdfGo1(){
  window.location.href = 'pdf/subject1.html';
}
function pdfGo2(){
  window.location.href = 'pdf/subject2.html';
}
function pdfGo3(){
  window.location.href = 'pdf/subject3.html';
}
function pdfGo4(){
  window.location.href = 'pdf/subject4.html';
}
function pdfGo5(){
  window.location.href = 'pdf/subject5.html';
}
function pdfGo6(){
  window.location.href = 'pdf/subject6.html';
}
function pdfGo7(){
  window.location.href = 'pdf/subject7.html';
}
function pdfGo8(){
  window.location.href = 'pdf/subject8.html';
}

// ---------------------------------------------------

// subject1.html

let current = 0;
const sections = document.querySelectorAll('.section');
function showSection(index){
  sections.forEach((sec, i) => {
    sec.classList.toggle("active", i === index);
  });
}

function nextSection(){
  if(current < sections.length - 1){
    current++;
    showSection(current);
  }
}

function prevSection(){
  if(current > 0){
    current--;
    showSection(current);
  }
}


// ------------------------------------------------------

function openPDF(file){
  window.open(file,'_self');
}

// --------------------------------------------------------

// resource.html

function resourceGo1(){
  window.location.href = 'resource/resource1.html';
}
function resourceGo2(){
  window.location.href = 'resource/resource2.html';
}
function resourceGo3(){
  window.location.href = 'resource/resource3.html';
}
function resourceGo4(){
  window.location.href = 'resource/resource4.html';
}
function resourceGo5(){
  window.location.href = 'resource/resource5.html';
}
function resourceGo6(){
  window.location.href = 'resource/resource6.html';
}
function resourceGo7(){
  window.location.href = 'resource/resource7.html';
}
function resourceGo8(){
  window.location.href = 'resource/resource8.html';
}


// ---------------------------------------------------
// note.html

function noteGo1(){
  window.location.href = 'note/note1.html';
}
function noteGo2(){
  window.location.href = 'note/note2.html';
}
function noteGo3(){
  window.location.href = 'note/note3.html';
}
function noteGo4(){
  window.location.href = 'note/note4.html';
}
function noteGo5(){
  window.location.href = 'note/note5.html';
}
function noteGo6(){
  window.location.href = 'note/note6.html';
}
function noteGo7(){
  window.location.href = 'note/note7.html';
}
function noteGo8(){
  window.location.href = 'note/note8.html';
}



// ------------------------------------------------

// questions.html

function questionGo1(){
  window.location.href='question/question1.html';
}
function questionGo2(){
  window.location.href='question/question2.html';
}
function questionGo3(){
  window.location.href='question/question3.html';
}
function questionGo4(){
  window.location.href='question/question4.html';
}
function questionGo5(){
  window.location.href='question/question5.html';
}
function questionGo6(){
  window.location.href='question/question6.html';
}
function questionGo7(){
  window.location.href='question/question7.html';
}
function questionGo8(){
  window.location.href='question/question8.html';
}


// ------------------------------------------------------

// responsive for navigation bar

function toggleMenu() {
  const menu = document.getElementById("menu");
  if(menu.style.display === 'flex'){
    menu.style.display = 'none';

  }else{
    menu.style.display = 'flex';
  }
}

// ------------------------------------------------------------

// index.html note

