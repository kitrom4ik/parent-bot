// ===============================
// ХРАНЕНИЕ ДАННЫХ
// ===============================


let children = JSON.parse(localStorage.getItem("children")) || [];

let activeChild = null;

let chart;



function save(){

localStorage.setItem(
"children",
JSON.stringify(children)
);

}





// ===============================
// УВЕДОМЛЕНИЯ
// ===============================


function toast(message){


let box=document.createElement("div");

box.className="toast";

box.innerText=message;


document.getElementById("toast")
.appendChild(box);



setTimeout(()=>{

box.remove();

},3000);


}






// ===============================
// ВОЗРАСТ
// ===============================


function ageMonths(date){


let birth=new Date(date);

let now=new Date();


return (

(now.getFullYear()-birth.getFullYear())*12

+

(now.getMonth()-birth.getMonth())

);


}








// ===============================
// ДОБАВЛЕНИЕ РЕБЕНКА
// ===============================


function addChild(){


let name=
document.getElementById("name").value;


let birth=
document.getElementById("birth").value;



if(!name || !birth){

toast("Заполните данные");

return;

}



let date=new Date(birth);



if(date>new Date()){

toast("Дата рождения не может быть в будущем");

return;

}



if(ageMonths(birth)>120*12){

toast("Некорректный возраст (>120 лет)");

return;

}




let child={


id:Date.now(),

name,

birth,


vaccines:[],


growth:[],


events:[]



};



children.push(child);



save();


render();


}








// ===============================
// ВЫБОР РЕБЕНКА
// ===============================


function selectChild(id){


activeChild=id;


render();


}






// ===============================
// УДАЛЕНИЕ РЕБЕНКА
// ===============================


function deleteChild(id){


children=

children.filter(

c=>c.id!==id

);



if(activeChild==id){

activeChild=null;

}



save();

render();


}







function getChild(){


return children.find(

c=>c.id==activeChild

);


}









// ===============================
// РЕНДЕР ДЕТЕЙ
// ===============================


function renderChildren(){


let box=
document.getElementById("children");



box.innerHTML="";



children.forEach(c=>{


box.innerHTML+=`


<div class="record">


<span onclick="selectChild(${c.id})">

👶 ${c.name}

</span>


<button 
class="delete"
onclick="deleteChild(${c.id})">

Удалить

</button>


</div>


`;


});


}









// ===============================
// СОВЕТЫ
// ===============================


function renderAdvice(){


let box=document.getElementById("advice");


let c=getChild();



if(!c){

box.innerHTML="Выберите ребёнка";

return;

}



let age=ageMonths(c.birth);



let text="";



if(age<6){

text=

"Питание: грудное молоко/смесь<br>"+
"Сон: формирование режима<br>"+
"Развитие: реакция на звуки";

}



else if(age<12){


text=

"Прикорм<br>"+
"Развитие моторики<br>"+
"Первые слова";


}



else if(age<36){


text=

"Развитие речи<br>"+
"Игры и обучение<br>"+
"Формирование навыков";


}



else{


text=

"Подготовка к школе<br>"+
"Физическая активность<br>"+
"Профилактические осмотры";


}



box.innerHTML=

`Возраст: ${age} месяцев<br><br>${text}`;



}









// ===============================
// КАЛЕНДАРЬ ПРИВИВОК
// ===============================



let vaccinePlan=[


["Гепатит B",0],

["БЦЖ",1],

["АКДС",3],

["АКДС",4],

["КПК",12]

];




function renderCalendar(){


let box=document.getElementById("calendar");


let c=getChild();


if(!c){

box.innerHTML="Выберите ребёнка";

return;

}



box.innerHTML="";



vaccinePlan.forEach(v=>{


let d=new Date(c.birth);


d.setMonth(

d.getMonth()+v[1]

);



box.innerHTML+=`

<div class="record">

${v[0]}

<br>

Дата:

${d.toLocaleDateString()}


</div>

`;


});


}









// ===============================
// ПРИВИВКИ
// ===============================


function addVaccine(){



let c=getChild();



if(!c){

toast("Выберите ребёнка");

return;

}



let name=
document.getElementById("vacName").value;



let date=
document.getElementById("vacDate").value;



if(!name||!date){

toast("Заполните данные");

return;

}




c.vaccines.push({

id:Date.now(),

name,

date

});



save();

render();


}





function renderVaccines(){

let box=document.getElementById("vaccines");

box.innerHTML="";

let c=getChild();

if(!c)return;


c.vaccines.forEach(v=>{


box.innerHTML+=`

<div class="record">

<div>

<b>${v.name}</b><br>

${v.date}

</div>


<div>


<button onclick="editVaccine(${v.id})">
✏️
</button>


<button class="delete"
onclick="deleteVaccine(${v.id})">
🗑
</button>


</div>


</div>


`;

});


}



function deleteVaccine(id){


let c=getChild();


c.vaccines=

c.vaccines.filter(

v=>v.id!==id

);



save();

render();


}





function editVaccine(id){


let c=getChild();


let v=c.vaccines.find(

x=>x.id===id

);



let name=prompt(
"Название прививки",
v.name
);



let date=prompt(
"Дата",
v.date
);



if(name && date){


v.name=name;

v.date=date;


save();

render();


}


}









// ===============================
// РОСТ И ВЕС
// ===============================



function addGrowth(){


let c=getChild();



if(!c){

toast("Выберите ребёнка");

return;

}



let h=document.getElementById("height").value;

let w=document.getElementById("weight").value;



if(!h||!w){

toast("Введите данные");

return;

}




c.growth.push({

id:Date.now(),

date:new Date().toLocaleDateString(),

height:h,

weight:w

});



save();


render();


}





function renderGrowth(){


let c=getChild();

let box=document.getElementById("growth");


box.innerHTML="";


if(!c)return;



c.growth.forEach(g=>{


box.innerHTML+=`

<div class="record">


<div>

${g.date}<br>

Рост: ${g.height} см<br>

Вес: ${g.weight} кг

</div>



<div>


<button onclick="editGrowth(${g.id})">
✏️
</button>


<button class="delete"
onclick="deleteGrowth(${g.id})">
🗑
</button>


</div>


</div>

`;

});


drawChart();


}





function deleteGrowth(id){


let c=getChild();


c.growth=

c.growth.filter(

g=>g.id!==id

);



save();

render();


}




function editGrowth(id){


let c=getChild();



let g=c.growth.find(

x=>x.id===id

);



let h=prompt(
"Рост",
g.height
);



let w=prompt(
"Вес",
g.weight
);



if(h&&w){


g.height=h;

g.weight=w;


save();

render();


}


}









// ===============================
// ДНЕВНИК
// ===============================


function addEvent(){



let c=getChild();


if(!c){

toast("Выберите ребёнка");

return;

}



let text=document.getElementById("event").value;


let date=document.getElementById("eventDate").value;



if(!text||!date){

toast("Заполните данные");

return;

}



c.events.push({

id:Date.now(),

text,

date

});


save();

render();


}







function renderEvents(){


let c=getChild();


let box=document.getElementById("events");


box.innerHTML="";


if(!c)return;



c.events.forEach(e=>{


box.innerHTML+=`

<div class="record">


<div>

${e.date}<br>

${e.text}

</div>



<div>


<button onclick="editEvent(${e.id})">
✏️
</button>



<button class="delete"
onclick="deleteEvent(${e.id})">
🗑
</button>


</div>



</div>


`;


});


}




function deleteEvent(id){


let c=getChild();



c.events=

c.events.filter(

e=>e.id!==id

);



save();

render();


}




function editEvent(id){


let c=getChild();



let e=c.events.find(

x=>x.id===id

);



let t=prompt(
"Событие",
e.text
);



let d=prompt(
"Дата",
e.date
);



if(t&&d){


e.text=t;

e.date=d;


save();

render();


}



}









// ===============================
// PDF
// ===============================



function exportPDF(){


let c=getChild();



if(!c){

toast("Выберите ребёнка");

return;

}



const {jsPDF}=window.jspdf;



let pdf=new jsPDF();



pdf.text(

"Карта ребёнка",

10,

20

);



pdf.text(

"Имя: "+c.name,

10,

35

);



pdf.text(

"Дата рождения: "+c.birth,

10,

45

);



pdf.save(

"Карта_"+c.name+".pdf"

);



}








// ===============================
// ОБЩИЙ РЕНДЕР
// ===============================


function render(){



renderChildren();

renderAdvice();

renderCalendar();

renderVaccines();

renderGrowth();

renderEvents();



}