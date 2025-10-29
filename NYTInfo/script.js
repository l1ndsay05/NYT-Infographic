
const yourkey = "8xb6QYY2hHlcAW8j7AcDFAH8IhEiRtgH";
const apiUrl = `https://api.nytimes.com/svc/topstories/v2/home.json?api-key=${yourkey}`;
//https://api.nytimes.com/svc/topstories/v2/home.json?api-key=yourkey

const container = document.getElementById("container");
const graphics = document.getElementById('graphics');

//writing date
const dateToday = document.getElementById('dateToday')
const date = new Date();
const year = date.getFullYear();
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const month = monthNames[date.getMonth()];
const day = date.getDate();
const dayNames = [
    "Monay", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
]
const weekDay = dayNames[date.getDay()-1];
dateToday.innerHTML = `<h2 class="spectral-regular">Today is ${weekDay},  ${month} ${day}, ${year}</h2>`;


//possible sections:
// arts, automobiles, books/review, business, fashion, food, health, home, insider,
// magazine, movies, nyregion, obituaries, opinion, politics, realestate, science, 
// sports, sundayreview, technology, theater, t-magazine, travel, upshot, us, world.
const sectionColors = [
  { section: "arts", color: "#6495ED" },          // cornflower blue
  { section: "automobiles", color: "#008B8B" },   // dark cyan
  { section: "books", color: "#00BFFF" },  // deep sky blue
  { section: "business", color: "#1E90FF" },      // dodger blue
  { section: "briefing", color: "#8c44ffff"},
  { section: "fashion", color: "#00CED1" },       // dark turquoise
  { section: "food", color: "#ADD8E6" },          // light blue
  { section: "health", color: "#87CEFA" },        // light sky blue
  { section: "home", color: "#20B2AA" },          // light sea green
  { section: "insider", color: "#48D1CC" },       // medium turquoise
  { section: "magazine", color: "#191970" },      // midnight blue
  { section: "movies", color: "#000080" },        // navy
  { section: "nyregion", color: "#4169E1" },      // royal blue
  { section: "obituaries", color: "#B0E0E6" },    // powder blue
  { section: "opinion", color: "#87CEEB" },       // sky blue
  { section: "politics", color: "#003049" },      // dark navy blue
  { section: "realestate", color: "#4682B4" },    // steel blue
  { section: "science", color: "#118AB2" },       // bright blue
  { section: "sports", color: "#008080" },        // teal
  { section: "sundayreview", color: "#40E0D0" },  // turquoise
  { section: "technology", color: "#073B4C" },    // deep cyan
  { section: "theater", color: "#0000FF" },       // pure blue
  { section: "t-magazine", color: "#5DADE2" },    // medium azure (adjusted to stay in blue range)
  { section: "travel", color: "#457B9D" },        // ocean blue
  { section: "upshot", color: "#AFEEEE" },        // pale turquoise
  { section: "us", color: "#00008B" },            // dark blue
  { section: "world", color: "#ff0000ff" }          // cadet blue
];


//console.log(sectionColors.length);

fetch(apiUrl)
    .then(response =>response.json())
    .then(data => {
        const counts = {};

        data.results.forEach(article =>{
            const section = article.section.toLowerCase();
            counts[section] = (counts[section] || 0)+1;

            const div = document.createElement("div");
            div.className = "article";
            div.innerHTML = `
                <h3 class="spectral-regular">${article.title}</h3>
                <p class="spectral-light" >${article.section}</p>
            `;

            container.appendChild(div);
            //console.log(article.section.length);

            // graphics.style.position = 'relative';
            // graphics.style.width = '100%';
            // graphics.style.height = '600px';
        });
        //bars
        Object.entries(counts).forEach(([section, count]) => {
            const colorMatch = sectionColors.find(obj => obj.section === section);
            const color = colorMatch ? colorMatch.color : "#999";

            const circle = document.createElement("div");
            circle.className = "circle";
            circle.style.backgroundColor = color;

            const size = count * 30;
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
                circle.innerText = `${section}`; // (${count} aritcles)
            })
            circle.addEventListener('mouseout', function(){
                circle.innerText = '';
            })

            graphics.appendChild(circle);

    });
})
      .catch(error => console.error("Error fetching data:", error));

