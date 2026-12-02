const planets = [
    { name: "Mercure", color: "gray", moons: 0 },
    { name: "Vénus", color: "goldenrod", moons: 0 },
    { name: "Terre", color: "royalblue", moons: 1 },
    { name: "Mars", color: "firebrick", moons: 2 },
    { name: "Jupiter", color: "peru", moons: 95 },
    { name: "Saturne", color: "darkkhaki", moons: 146 },
    { name: "Uranus", color: "lightseagreen", moons: 28 },
    { name: "Neptune", color: "darkblue", moons: 16 }
];

const section = document.querySelector(".listPlanets");

section.style.display = "flex";
section.style.flexWrap = "wrap";
section.style.gap = "30px";
section.style.alignItems = "flex-start";

for (const planet of planets) {
    const planetDiv = document.createElement("div");

    planetDiv.classList.add("planet");
    planetDiv.style.backgroundColor = planet.color;
    planetDiv.style.color = "white";

    const name = document.createElement("span");
    name.textContent = planet.name;
    planetDiv.appendChild(name);

    section.appendChild(planetDiv);

    const moonContainer = document.createElement("div");

    moonContainer.style.position = "absolute";
    moonContainer.style.top = "130px";
    moonContainer.style.left = "0";
    moonContainer.style.width = "124px";
    moonContainer.style.display = "flex";
    moonContainer.style.flexWrap = "wrap";
    moonContainer.style.gap = "4px";

    planetDiv.appendChild(moonContainer);

    for (let i = 0; i < planet.moons; i++) {
        const moonDiv = document.createElement("div");

        moonDiv.classList.add("moon");

        moonDiv.style.position = "static";
        moonDiv.style.width = "10px";
        moonDiv.style.height = "10px";
        moonDiv.style.border = "1px solid red";

        moonDiv.title = `Lune ${i + 1} de ${planet.name}`;

        moonContainer.appendChild(moonDiv);
    }

    const moonRows = Math.ceil(planet.moons / 8);
    planetDiv.style.marginBottom = `${moonRows * 16 + 20}px`;
}
