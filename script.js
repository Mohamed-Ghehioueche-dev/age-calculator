// inputs 
let day=document.querySelector('#day');
let month=document.querySelector('#month');
let year=document.querySelector('#year');

// errors
let errors=document.querySelectorAll('.error');

// resualts
let yearsRes=document.querySelector('.years-res');
let monthsRes=document.querySelector('.months-res');
let daysRes=document.querySelector('.days-res');

// button 
let btn=document.querySelector('.btn');

btn.addEventListener('click', ()=>{
    clearError()
    if(day.value.length<1 || day.value>31){
      errors[0].innerText='Must be a valid day';
      day.style.borderColor="#ff5757ff";
    }else{
      let d= new Date();
      daysRes.innerText=Math.abs(d.getDate() - day.value)+" ";
    }

    if(month.value.length<1 || month.value>12){
      errors[1].innerText='Must be a valid month';
      month.style.borderColor="#ff5757ff";
    }else{
      let d= new Date();
      monthsRes.innerText=Math.abs(d.getMonth() + 1 - month.value)+" ";
    }

    if(year.value.length<1 || year.value>2030){
      errors[2].innerText='Must be in the past';
      year.style.borderColor="#ff5757ff";
    }else{
      let d= new Date();
      yearsRes.innerText=Math.abs(d.getFullYear() - year.value)+" ";
    }

  })

// error function 
  function clearError(){
    for(let i=0 ; i<errors.length; i++){
      errors[i].innerText="";
    }
    day.style.borderColor="";
    month.style.borderColor="";
    year.style.borderColor="";
    // res
    yearsRes.innerText='-- ';
    monthsRes.innerText='-- ';
    daysRes.innerText='-- ';
  }

