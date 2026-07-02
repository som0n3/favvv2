//inputs
const dd= document.getElementById('day');
const mm= document.getElementById('month');
const yyyy= document.getElementById('year');
//Spans
const y=document.querySelector('.ye');
const m=document.querySelector('.mo');
const d=document.querySelector('.da');

function calc(){
    const today = new Date();

const currentYear = today.getFullYear();

const currentMonth = today.getMonth() + 1; // JS months are 0-11

const currentDay = today.getDate();
    const yer= yyyy.value;
    const years= Number(yyyy.value);
    if(years < currentYear  && yer.length === 4 && !isNaN(years)){
        y.textContent=currentYear  - years;
    }else{
       yyyy.value = ''; 
        yyyy.placeholder = 'invalid'; 
    }

    const mon= mm.value;
    const month= Number(mm.value);
    if(  month <=currentMonth  && mon.length <= 2 && !isNaN(month)){
        m.textContent=currentMonth  - month;
    }else{
       mm.value = ''; 
        mm.placeholder = 'invalid'; 
    }

    const day= dd.value;
    const dat= Number(dd.value);
    if( dat <= currentDay && day.length <= 2 && !isNaN(dat)){
        d.textContent= currentDay - dat;
    }else{
       dd.value = ''; 
        dd.placeholder = 'invalid'; 
    }
}

