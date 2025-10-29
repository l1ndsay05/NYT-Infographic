//nyt api
const yourkey = "8xb6QYY2hHlcAW8j7AcDFAH8IhEiRtgH";
const apiUrl = `https://api.nytimes.com/svc/topstories/v2/home.json?api-key=${yourkey}`;

//getting date:
const date = document.getElementById('date');
const dateToday = new Date();

const year = dateToday.getFullYear();
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const month = monthNames[dateToday.getMonth()];
const day = dateToday.getDate();
const dayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
]
const weekDay = dayNames[dateToday.getDay()];
date.innerHTML = `<h2 >Today is ${weekDay},  ${month} ${day}, ${year}</h2>`;

//graphics
const graphics = document.getElementById('graphics');

const sectionColors = [
  { section: "arts", color: "#4D86A5" },
  { section: "automobiles", color: "#081B47" },
  { section: "books", color: "#0A44F2" },
  { section: "business", color: "#7ED3ED" },
  { section: "briefing", color: "#6660F2" },
  { section: "fashion", color: "#4D86A5" },
  { section: "food", color: "#081B47" },
  { section: "health", color: "#0A44F2" },
  { section: "home", color: "#7ED3ED" },
  { section: "insider", color: "#6660F2" },
  { section: "magazine", color: "#4D86A5" },
  { section: "movies", color: "#081B47" },
  { section: "nyregion", color: "#0A44F2" },
  { section: "obituaries", color: "#7ED3ED" },
  { section: "opinion", color: "#6660F2" },
  { section: "politics", color: "#4D86A5" },
  { section: "realestate", color: "#081B47" },
  { section: "science", color: "#0A44F2" },
  { section: "sports", color: "#7ED3ED" },
  { section: "sundayreview", color: "#6660F2" },
  { section: "technology", color: "#4D86A5" },
  { section: "theater", color: "#081B47" },
  { section: "t-magazine", color: "#0A44F2" },
  { section: "travel", color: "#7ED3ED" },
  { section: "upshot", color: "#6660F2" },
  { section: "us", color: "#4D86A5" },
  { section: "world", color: "#081B47" },
  { section: "climate", color: "#58A4B0" },       
  { section: "your-money", color: "#5A7BCF" },  
  { section: "style", color: "#90C2E7" }        
];


function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

//list:
const storyList = document.getElementById('storyList');
//listing top stories:
fetch(apiUrl)
    .then(response =>response.json())
    .then(data => {
        const counts = {};

        data.results.forEach(article =>{
            const section = article.section.toLowerCase();
            counts[section] = (counts[section] || 0)+1;

            const li = document.createElement("li");
            li.className = "article";
            li.innerHTML = `
                <p>${article.title}</p>
            `;
            storyList.appendChild(li);
        });

            Object.entries(counts).forEach(([section, count]) => {
            const colorMatch = sectionColors.find(obj => obj.section === section);
            //const color = colorMatch ? colorMatch.color : "#999";
            const color = colorMatch ? hexToRgba(colorMatch.color, 0.5) : "rgba(153,153,153,0.5)";

            const circle = document.createElement("div");
            circle.className = "circle";
            //circle.style.backgroundColor = "rgba(255, 0, 0, 0.5)"; // red, 50% opacity

            circle.style.backgroundColor = color;

            const size = count * 50;
            circle.style.width = `${size}px`;
            circle.style.height = `${size}px`;
            circle.style.display = 'inline-block';
            circle.style.borderRadius = "50%";
            circle.style.position = 'absolute';

            const maxX = graphics.clientWidth - size;
            const maxY = graphics.clientHeight - size;
            const x = Math.random()* maxX;
            const y = Math.random() * maxY;
            
            circle.style.left = `${x}px`;
            circle.style.top = `${y}px`;
            
            circle.addEventListener('mouseover', function(){
                //center of circle
                circle.innerText = `${section}`; // (${count} aritcles)
            })
            circle.addEventListener('mouseout', function(){
                circle.innerText = '';
            })

            graphics.appendChild(circle);

        });

 })
       .catch(error => console.error("Error fetching data:", error));


const keyDiv = document.getElementById('key');

sectionColors.forEach(item =>{
    const entry = document.createElement('div');
    entry.classList.add('key-entry');
    const circle = document.createElement('span');
    circle.classList.add('color-circle');
    circle.style.backgroundColor = item.color;

    const label = document.createElement('span');
    label.textContent = item.section;

    entry.appendChild(circle);
    entry.appendChild(label);
    keyDiv.appendChild(entry);
})