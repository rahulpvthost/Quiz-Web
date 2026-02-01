const question =document.querySelector('.kk').innerText = ' 1.What is the name of the Nine-Tailed Fox sealed inside Naruto?';

const opt1=document.querySelector('.one').innerText='Shukaku';
const opt2=document.querySelector('.two').innerText='Kurama';
const opt3=document.querySelector('.three').innerText='Gyuki';
let cont =0;
let score=0;

function first(clickedBtn){
  if(cont ==0){
     cont++;

    document.querySelector('.one').style.backgroundColor=" #f19aa2";
    document.querySelector('.two').style.backgroundColor=" #c8f7c5";
    document.querySelector('.three').style.backgroundColor=" #f19aa2";
      if(clickedBtn.classList.contains("two")){
        score++;
      }
    }
    

  else   if (cont==1) {
      cont++;

    document.querySelector('.one').style.backgroundColor="#f19aa2"
    document.querySelector('.two').style.backgroundColor="#f19aa2"
    document.querySelector('.three').style.backgroundColor="#c8f7c5"
    if(clickedBtn.classList.contains("three")){
      score++;
    }
    
  }else{
    cont++;

    document.querySelector('.one').style.backgroundColor="#c8f7c5"
    document.querySelector('.two').style.backgroundColor="#f19aa2"
    document.querySelector('.three').style.backgroundColor="#f19aa2"
   if(clickedBtn.classList.contains("one")){
    score++;
   }
  }
}

function second(clickedBtn){
  if(cont==0){
     cont++;

    document.querySelector('.one').style.backgroundColor=" #f19aa2";
    document.querySelector('.two').style.backgroundColor=" #c8f7c5";
   
    document.querySelector('.three').style.backgroundColor=" #f19aa2";
      if(clickedBtn.classList.contains("two")){
        score++;
      }

    
  } else if (cont==1){
    cont++;

     document.querySelector('.one').style.backgroundColor="#f19aa2"
    document.querySelector('.two').style.backgroundColor="#f19aa2"
    document.querySelector('.three').style.backgroundColor="#c8f7c5"
     if(clickedBtn.classList.contains("three")){
        score++;
      }

  }else{
    cont++;

     document.querySelector('.one').style.backgroundColor="#c8f7c5"
    document.querySelector('.two').style.backgroundColor="#f19aa2"
    document.querySelector('.three').style.backgroundColor="#f19aa2"
    if(clickedBtn.classList.contains("one")){
        score++;
      }

  }
  
}
function third(clickedBtn){
  if(cont==0){
     cont++;

    document.querySelector('.one').style.backgroundColor=" #f19aa2";
    document.querySelector('.two').style.backgroundColor=" #c8f7c5";
    document.querySelector('.three').style.backgroundColor=" #f19aa2";
    if(clickedBtn.classList.contains("two")){
        score++;
      }
  } else if(cont==1){
    cont++;

    document.querySelector('.one').style.backgroundColor="#f19aa2"
    document.querySelector('.two').style.backgroundColor="#f19aa2"
    document.querySelector('.three').style.backgroundColor="#c8f7c5"
    if(clickedBtn.classList.contains("three")){
        score++;
      }

    

  }else{
    cont++;

    document.querySelector('.one').style.backgroundColor="#c8f7c5"
    document.querySelector('.two').style.backgroundColor="#f19aa2"
    document.querySelector('.three').style.backgroundColor="#f19aa2"
    if(clickedBtn.classList.contains("one")){
        score++;
      }
  }
}

function move(){
  if(cont==1){
    document.querySelector('.kk').innerText='2.Who is the first Hokage of the Hidden Leaf Village? ?';
    document.querySelector('.one').style.backgroundColor=" white";
    document.querySelector('.two').style.backgroundColor="white";
    document.querySelector('.three').style.backgroundColor="white";
  
    const opt1=document.querySelector('.one').innerText='Tobirama Senju';
    const opt2=document.querySelector('.two').innerText='Minato Namikaze';
    const opt3=document.querySelector('.three').innerText='Hashirama Senju';
  }else if(cont==2){
    document.querySelector('.kk').innerText='3.Which clan does Sasuke Uchiha belong to ?';
    document.querySelector('.one').style.backgroundColor=" white";
    document.querySelector('.two').style.backgroundColor="white";
    document.querySelector('.three').style.backgroundColor="white";
  
    const opt1=document.querySelector('.one').innerText='Uchiha';
    const opt2=document.querySelector('.two').innerText='Senju';
    const opt3=document.querySelector('.three').innerText='Uzumaki';
  }else{
    window.location.href= "score.html?score="+score;
    

  }
  
}



