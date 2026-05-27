// ========================================
// DARK MODE
// ========================================

const darkModeBtn =
document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

});

// ========================================
// SEARCH FUNCTION
// ========================================

async function searchSubjects(){

const input =
document.getElementById("search")
.value
.trim();

const results =
document.getElementById("results");

const resultTitle =
document.getElementById("result-title");

const resultImage =
document.getElementById("result-image");

const aiSummary =
document.getElementById("ai-summary");

const wikiLink =
document.getElementById("wiki-link");

// SHOW LOADING

results.style.display = "block";

resultTitle.innerHTML =
"Loading...";

aiSummary.innerHTML = `

<div class="loader"></div>

<p>Searching ADT Knowledge Engine...</p>

`;

results.scrollIntoView({
behavior:"smooth"
});

try{

// WIKIPEDIA SEARCH

const response =
await fetch(

`https://en.wikipedia.org/api/rest_v1/page/summary/${input}`

);

const data =
await response.json();

// TITLE

resultTitle.innerHTML =
data.title || "No Result Found";

// IMAGE

if(data.thumbnail){

resultImage.src =
data.thumbnail.source;

resultImage.style.display =
"block";

}else{

resultImage.style.display =
"none";

}

// SUMMARY

aiSummary.innerHTML = `

<h3>Definition</h3>

<p>
${data.extract || "No information found."}
</p>

<h3>Real Life Applications</h3>

<ul>

<li>Used in education and research</li>

<li>Important in science and technology</li>

<li>Helps students understand concepts better</li>

</ul>

<h3>Fun Facts</h3>

<ul>

<li>Knowledge grows every day through research.</li>

<li>Scientists continuously discover new things.</li>

<li>This topic is studied worldwide.</li>

</ul>

`;

// WIKI LINK

wikiLink.href =
data.content_urls.desktop.page;

// AUTO SCROLL

results.scrollIntoView({
behavior:"smooth"
});

// SPEAK RESULTS


}catch(error){

resultTitle.innerHTML =
"Topic Not Found";

aiSummary.innerHTML = `

<p>

ADT could not find information
about this topic.

Try another educational term.

</p>

`;

}

}

// ========================================
// ENTER KEY SEARCH
// ========================================

document
.getElementById("search")
.addEventListener("keypress", function(event){

if(event.key === "Enter"){

searchSubjects();

}

});

// ========================================
// VOICE SEARCH
// ========================================

const voiceBtn =
document.getElementById("voiceBtn");

if('webkitSpeechRecognition' in window){

const recognition =
new webkitSpeechRecognition();

recognition.continuous = false;

recognition.lang = "en-US";

voiceBtn.addEventListener("click", () => {

recognition.start();

});

recognition.onresult = function(event){

const transcript =
event.results[0][0].transcript;

document.getElementById("search").value =
transcript;

searchSubjects();

};

}

// ========================================
// TEXT TO SPEECH
// ========================================

function speakText(text){

const speech =
new SpeechSynthesisUtterance(text);

speech.lang = "en-US";

speech.volume = 1;

speech.rate = 1;

speech.pitch = 1;

window.speechSynthesis.speak(speech);

}

// ========================================
// BOOKMARK SYSTEM
// ========================================

function saveBookmark(topic){

let bookmarks =
JSON.parse(localStorage.getItem("adtBookmarks"))
|| [];

bookmarks.push(topic);

localStorage.setItem(
"adtBookmarks",
JSON.stringify(bookmarks)
);

alert("Bookmark Saved!");

}
// ========================================
// MANUAL VOICE ASSISTANT
// ========================================

const speakBtn =
document.getElementById("speakBtn");

const stopSpeakBtn =
document.getElementById("stopSpeakBtn");

let currentSpeech = null;

// START SPEAKING

speakBtn.addEventListener("click", () => {

const text =
document.getElementById("ai-summary")
.innerText;

currentSpeech =
new SpeechSynthesisUtterance(text);

currentSpeech.lang = "en-US";

currentSpeech.rate = 1;

window.speechSynthesis.speak(currentSpeech);

});

// STOP SPEAKING

stopSpeakBtn.addEventListener("click", () => {

window.speechSynthesis.cancel();

});
