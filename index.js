const innerBox = document.querySelector('#innerBox');
const show = document.querySelector('#show');
const btn = document.querySelector('#btn');
const score = document.querySelector('#score');


let startTime , endTime , totalTime;
const texts = [
    "The quick brown fox jumps over the lazy dog.",
    "Typing fast is a valuable skill.",
    "Practice makes perfect in every field.",
    "JavaScript powers the interactive web.",
    "Front-end development is fun and challenging.",
    "Stay focused and keep learning every day.",
    "Debugging is like being a detective in code.",

    "I told my computer I needed a break, now it won’t stop sending vacation ads.",
    "Why do programmers prefer dark mode? Because light attracts bugs!",
    "I ate a clock yesterday. It was very time-consuming.",
    "404: Funny sentence not found.",
    "If at first you don’t succeed, call it version 1.0.",
    "My code works... I have no idea why.",
    "Debugging: Being the detective in a crime movie where you are also the murderer.",
    "Life is short, eat dessert first and then debug your app.",
    "I put my phone on airplane mode, but it didn’t fly.",
    "Sometimes I pretend to be normal, but it gets boring so I go back to coding.",
    "I would love to change the world, but they won’t give me the source code.",
    "Why don’t skeletons fight each other? They don’t have the guts.",
    "Parallel lines have so much in common. It’s a shame they’ll never meet.",
    "The hardest part of programming is naming things... and typing accurately!"
];

const calculateTypingSpeed = (time_taken) => {
    let totalWords = innerBox.value.trim();
    let actualWords = totalWords === '' ? 0 : totalWords.split(" ").length;

    if(actualWords !== 0){
        let typing_speed = (actualWords/time_taken) * 60;
        typing_speed = Math.round(typing_speed);
        score.innerHTML = `Your typing speed is ${typing_speed} words per minute & you typed ${actualWords}`
    }
    else{
        score.innerHTML = `Your typing speed is 0 words per minute & time taken ${time_taken} sec`
    }
}
const endTyping = () => {
    btn.innerText = "Start"

    let date = new Date();
    endTime = date.getTime();

    totalTime  = (endTime - startTime)/1000; 

    calculateTypingSpeed(totalTime);
    show.innerHTML = "";
    innerBox.value = "";
}
const startTyping = () => {
    let randomNumber = Math.floor(Math.random() * texts.length);
    show.innerHTML = texts[randomNumber];

    let date = new Date();
    startTime = date.getTime();

    btn.innerText = "Done";
}


btn.addEventListener('click',() => {
    switch(btn.innerText.toLowerCase()){
        case "start":
            innerBox.removeAttribute('disabled');
            startTyping();
            break;

        case "done":
            innerBox.setAttribute('disabled','true');
            endTyping();
            break;
    }
})