let currentJoke = {setup:"", punchline:""};
async function getJoke(){
document.getElementById("setup").textContent = "Loading...";
document.getElementById("punchline").textContent = "";
document.getElementById("revealBtn").disabled = true;
try {
let res = await fetch("https://official-joke-api.appspot.com/random_joke");
let data = await res.json();
currentJoke = data;
document.getElementById("setup").textContent = data.setup;
document.getElementById("revealBtn").disabled = false;
} catch(e){
document.getElementById("setup").textContent = "Error fetching joke.";
}
}
function reveal(){
document.getElementById("punchline").textContent = currentJoke.punchline;
document.getElementById("revealBtn").disabled = true;
}