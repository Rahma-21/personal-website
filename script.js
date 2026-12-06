const projects = [
  {
    color: "blue",
    image:"./img/Wujhatak.png",
    title: "Wujhatak",
    description: "Tourism-focused application design.",
    tags: ["UI/UX", "Figma", "User Research"],
    highlight: "Tourism App",
    codeUrl: "https://www.behance.net/gallery/242180487/Wujhatak-mobile-Application-case-study-UI-UX-design",
    // demoUrl: "https://example.com/portfolio",
  },
  {
    color: "purple",
    image: "./img/luna.png" ,
    title: "Luna Mare",
    description: "A website concept for a luxury seafood restaurant.",
    tags: ["UI/UX", "Web Design", "Figma"],
    highlight: "Luxury Seafood Restaurant Website",
    codeUrl: "https://www.behance.net/gallery/240012211/Luna-Mare-Landing-Page",
    // demoUrl: "https://example.com/weather",
  },
  {
    color: "orange",
    image:"./img/Nea.png",
    title: "Néa",
    description: "A digital experience focused on sustainability.",
    tags: ["UI/UX", "Web Design"],
    highlight: "Eco-friendly Website",
    codeUrl: "https://www.behance.net/gallery/240012211/Luna-Mare-Landing-Page",
    // demoUrl: "https://example.com/products",
  },
  {
    color: "green",
    image: "./img/Nea.png",
    title: "Clipix",
    description: "A UX research project exploring user experiences and interface design.",
    tags: ["UX Research", "User Interviews"],
    highlight: "UX Research Project",
    codeUrl: "https://www.behance.net/gallery/240012211/Luna-Mare-Landing-Page",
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
