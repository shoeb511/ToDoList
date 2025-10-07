const add_button = document.querySelector('.add_button');
const modalCont = document.querySelector('.modal_cont');
const textArea = document.querySelector('.textarea_cont');
const mainCont = document.querySelector('.main_cont');
const allPriorityColor = document.querySelectorAll(".priority-color");



isModalCont = false;

add_button.addEventListener('click', function(){
    //console.log(activePriority);
    if(isModalCont){
        modalCont.style.display = 'none';
        isModalCont = false;
    }
    else{
        modalCont.style.display = 'flex';
        isModalCont = true;
        
    }
})

let ticketPriorityColor = 'red';

//priority color conaainer code for all priorities
for(let i=0; i<allPriorityColor.length; i++){
    allPriorityColor[i].addEventListener("click", function(e){
        console.log("clicked");
        //console.log(e.target);
        for(let j=0; j<allPriorityColor.length; j++){
            if(allPriorityColor[j].classList.contains("active")){
                allPriorityColor[j].classList.remove("active");
            }
        }
        e.target.classList.add("active");
        console.log(e.target.classList[1]);
        ticketPriorityColor = e.target.classList[1];
    })
}


textArea.addEventListener('keydown', function(e){
    console.log(e);
    if(e.key == 'Enter'){
        modalCont.style.display = 'none';
        isModalCont = false;    
        let task = textArea.value;
        textArea.value = '';   
        generateTicket(task, ticketPriorityColor); 
    }
})

function generateTicket(task, ticketPriorityColor){
    const ticket = document.createElement('div');
    ticket.className = "ticket";
    ticket.innerHTML =  `
        <div class="ticket_color ${ticketPriorityColor}"></div>
        <div class="ticket_id"></div>
        <div class="task_area">${task}</div>
    `; 
    mainCont.appendChild(ticket);
}

