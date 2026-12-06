const projects = [
  {
    color: "blue",
    image:"./img/Wujhatak.png",
    title: "Personal Website",
    description: "My own responsive website with projects, skills and education.",
    tags: ["HTML", "CSS", "JavaScript"],
    highlight: "Responsive layout with flex and grid",
    codeUrl: "https://github.com/",
    // demoUrl: "https://example.com/portfolio",
  },
  {
    color: "purple",
    image: "./img/luna.png" ,
    title: "Weather App",
    description: "A weather app layout built from a Figma design.",
    tags: ["HTML", "CSS"],
    highlight: "Media queries for tablet and phone",
    codeUrl: "https://github.com/",
    // demoUrl: "https://example.com/weather",
  },
  {
    color: "orange",
    image:"./img/Nea.png",
    title: "Product List",
    description: "A page that shows products from a JavaScript array.",
    tags: ["JavaScript", "DOM"],
    highlight: "Creating elements from data",
    codeUrl: "https://github.com/",
    // demoUrl: "https://example.com/products",
  },
  {
    color: "green",
    image: "./img/Nea.png",
    title: "Contact Form",
    description: "A form that checks the values and shows messages.",
    tags: ["HTML", "JavaScript"],
    highlight: "Form submit and validation",
    codeUrl: "https://github.com/",
    // demoUrl: "https://example.com/form",
  },
];

const template = document.querySelector("#project-card");
const grid = document.querySelector("#projects");

projects.forEach((project) => {

  const card = template.content.cloneNode(true);
  const item = card.querySelector(".tags");
  const projectImage = card.querySelector(".project-image");
 
  card.querySelector(".banner").classList.add(project.color);
  projectImage.src = project.image;
  projectImage.alt = project.title;
  card.querySelector(".highlight-text").textContent = project.highlight;
  card.querySelector("h3").textContent = project.title;
  card.querySelector(".description").textContent = project.description;
  card.querySelector('.code').href = project.codeUrl;
//   card.querySelector('.demo').href = project.demoUrl;

  project.tags.forEach((t) => {
    const spans = document.createElement("span");
    spans.textContent = t;
    spans.classList.add("tag");
    
    item.append(spans);
  })

  grid.append(card);
})
