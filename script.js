function clickButton(){
    const answers = [
        "SATISFIED",
        "BURN",
        "NONESTOP",
        "HELPLESS",
        "ALEXANDER HAMILTON",
        "MY SHOT",
        "SCHYLER SISTERS",
        "WAIT FOR IT",
        "GUNS AND SHIPS",
        ];
       
         const numeroAleatorio=Math.floor(Math.random()*answers.length);
         document.getElementById("answer").textContent=answers[numeroAleatorio];

         }

