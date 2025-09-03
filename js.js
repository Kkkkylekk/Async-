console.log("First message");

setTimeout(() => {
console.log("Second message (after 2 seconds)"); }, 2000);
console.log("Third message");

function getRandomDog() {
fetch("https://dog.ceo/api/breed/hound/afghan/images/random")
.then(response => { 
if (!response.ok) { 
throw new Error("Network response was not ok " + response.statusText);

} return response.json();

})

.then(data => {
console.log("Here's a random dog picture:", data.message); 
const dogImage = document.getElementById("dogImage"); 
dogImage.src = data.message; })
.catch(error => console.error("Error fetching dog image:", error));
}



async function getActivity() {

try {

let response = await fetch("https://bored-api.appbrewery.com/filter?type=education");

let data = await  response.json();

console.log("Here's something you can do:", data.activity);

} catch (error) {

console.error("Error:", error); }

}

getActivity()