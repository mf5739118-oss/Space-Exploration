const spaceObjects = {

    "Sagittarius A*": {
        image:"https://upload.wikimedia.org/wikipedia/commons/1/15/Sag_A%2A.jpg",
        description:"Sagittarius A* is the supermassive black hole located at the heart of the Milky Way galaxy. Scientists estimate that it has a mass millions of times greater than our Sun.",
        type:"Supermassive Black Hole",
        location:"Center of the Milky Way",
        mass:"≈ 4.3 million Solar Masses",
        distance:"≈ 26,000 light-years"
    },

    "Cygnus X-1": {
        image:"https://svs.gsfc.nasa.gov/vis/a000000/a004900/a004997/Cyg_X-1.00001_print.jpg",
        description:"Cygnus X-1 is a stellar-mass black hole system discovered through its powerful X-ray emissions. It is orbiting a massive companion star.",
        type:"Stellar Black Hole",
        location:"Cygnus Constellation",
        mass:"≈ 21 Solar Masses",
        distance:"≈ 6,000 light-years"
    },

    "Messier 87*": {
        image:"https://upload.wikimedia.org/wikipedia/commons/4/4f/M87_black_hole.png",
        description:"Messier 87* is a supermassive black hole in the center of the giant elliptical galaxy Messier 87. It became world famous after the Event Horizon Telescope captured its shadow.",
        type:"Supermassive Black Hole",
        location:"Virgo Cluster",
        mass:"≈ 6.5 billion Solar Masses",
        distance:"≈ 55 million light-years"
    },

    "TON 618": {
        image:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=85",
        description:"TON 618 is an extremely distant quasar powered by a gigantic black hole. It is considered one of the largest known black holes.",
        type:"Quasar Black Hole",
        location:"Canes Venatici",
        mass:"≈ 40 billion Solar Masses",
        distance:"≈ 18.2 billion light-years"
    },

    "Phoenix A": {
        image:"https://upload.wikimedia.org/wikipedia/commons/1/1d/Betelgeuse_size_comparison.jpg",
        description:"Phoenix A is an enormous black hole candidate located in the Phoenix galaxy cluster. It is associated with one of the most powerful active galactic environments known.",
        type:"Supermassive Black Hole",
        location:"Phoenix Cluster",
        mass:"≈ 100 billion Solar Masses",
        distance:"≈ 5.8 billion light-years"
    },

    "Holmberg 15A*": {
        image:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=85",
        description:"Holmberg 15A* is an extremely massive black hole located at the center of the giant galaxy Holmberg 15A.",
        type:"Supermassive Black Hole",
        location:"Abell 85 Cluster",
        mass:"≈ 40 billion Solar Masses",
        distance:"≈ 700 million light-years"
    },

    "HLX-1": {
        image:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=85",
        description:"HLX-1 is a strong candidate for an intermediate-mass black hole. It produces powerful X-ray emissions and may represent a missing link between stellar and supermassive black holes.",
        type:"Intermediate-Mass Black Hole",
        location:"ESO 243-49 Galaxy",
        mass:"≈ 10,000 Solar Masses",
        distance:"≈ 290 million light-years"
    },

    "Mercury": {
        image:"https://photojournal.jpl.gov/jpeg/PIA15162.jpg",
        description:"Mercury is the smallest planet and the closest to the Sun. Its heavily cratered surface resembles the Moon. With almost no substantial atmosphere, it experiences extreme temperature changes between day and night.",
        type:"Terrestrial Planet",
        location:"Solar System — first planet from the Sun",
        mass:"3.30 × 10^23 kg",
        distance:"≈ 77 million km from Earth on average"
    },

    "Venus": {
        image:"https://photojournal.jpl.gov/jpeg/PIA00104.jpg",
        description:"Venus is the second planet from the Sun. Its dense carbon-dioxide atmosphere traps heat in an extreme greenhouse effect, making its surface the hottest of the eight planets. Thick clouds of sulfuric acid surround it.",
        type:"Terrestrial Planet",
        location:"Solar System — second planet from the Sun",
        mass:"4.87 × 10^24 kg",
        distance:"≈ 41 million km from Earth at closest approach"
    },

    "Earth": {
        image:"https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/0/885/modis_wonderglobe_lrg.jpg",
        description:"Earth is the third planet from the Sun and the only world currently known to support life. Around 71 percent of its surface is covered by water. Its atmosphere and magnetic field help protect life.",
        type:"Terrestrial Planet",
        location:"Solar System — third planet from the Sun",
        mass:"5.97 × 10^24 kg",
        distance:"≈ 149.6 million km from the Sun"
    },

    "Mars": {
        image:"https://photojournal.jpl.gov/jpeg/PIA04591.jpg",
        description:"Mars is a cold desert world called the Red Planet because iron minerals in its soil have oxidized. It has Olympus Mons, the largest known volcano in the Solar System, and evidence of ancient flowing water.",
        type:"Terrestrial Planet",
        location:"Solar System — fourth planet from the Sun",
        mass:"6.42 × 10^23 kg",
        distance:"≈ 225 million km from the Sun"
    },

    "Jupiter": {
        image:"https://photojournal.jpl.gov/jpeg/PIA02873.jpg",
        description:"Jupiter is the largest planet, a gas giant made mostly of hydrogen and helium. Its Great Red Spot is a giant storm observed for centuries. Its moons include Europa and Ganymede.",
        type:"Gas Giant",
        location:"Solar System — fifth planet from the Sun",
        mass:"1.90 × 10^27 kg",
        distance:"≈ 778 million km from the Sun"
    },

    "Saturn": {
        image:"https://photojournal.jpl.gov/jpeg/PIA01364.jpg",
        description:"Saturn is a gas giant famous for its rings, made mainly of ice and rocky particles. It has many moons, including Titan, which has lakes and rivers of liquid methane and ethane.",
        type:"Gas Giant",
        location:"Solar System — sixth planet from the Sun",
        mass:"5.68 × 10^26 kg",
        distance:"≈ 1.43 billion km from the Sun"
    },

    "Uranus": {
        image:"https://photojournal.jpl.gov/jpeg/PIA18182.jpg",
        description:"Uranus is an ice giant whose blue-green colour comes from methane in its atmosphere. It rotates at an extreme tilt, creating unusual seasons that last many Earth years.",
        type:"Ice Giant",
        location:"Solar System — seventh planet from the Sun",
        mass:"8.68 × 10^25 kg",
        distance:"≈ 2.87 billion km from the Sun"
    },

    "Neptune": {
        image:"https://photojournal.jpl.gov/jpeg/PIA01492.jpg",
        description:"Neptune is the eighth and most distant recognized planet from the Sun. This ice giant has a deep-blue atmosphere and extremely fast winds. Its largest moon is Triton.",
        type:"Ice Giant",
        location:"Solar System — eighth planet from the Sun",
        mass:"1.02 × 10^26 kg",
        distance:"≈ 4.50 billion km from the Sun"
    },

    "The Sun": {
        image:"https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0304.jpg",
        description:"The Sun is a G-type main-sequence star at the centre of our Solar System. Nuclear fusion in its core converts hydrogen into helium and releases the energy that powers our planetary system.",
        type:"G-type Main-Sequence Star",
        location:"Centre of the Solar System",
        mass:"≈ 1.99 × 10^30 kg",
        distance:"≈ 150 million km from Earth"
    },

    "Sirius": {
        image:"https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1200&q=85",
        description:"Sirius is the brightest star in Earth's night sky. It is a binary system: Sirius A is a bright main-sequence star and Sirius B is a faint white dwarf.",
        type:"Binary Star System",
        location:"Canis Major constellation",
        mass:"Sirius A ≈ 2 solar mass; Sirius B ≈ 1 solar mass",
        distance:"≈ 8.6 light-years from Earth"
    },

    "Betelgeuse": {
        image:"https://upload.wikimedia.org/wikipedia/commons/1/1d/Betelgeuse_size_comparison.jpg",
        description:"Betelgeuse is a red supergiant in Orion. It is in a late stage of stellar evolution and is expected to eventually explode as a supernova, although its timing is unknown. Its size and brightness vary.",
        type:"Red Supergiant Star",
        location:"Orion constellation",
        mass:"Roughly 10–20 solar masses (estimated)",
        distance:"≈ 500–600 light-years from Earth"
    },

    "Polaris": {
        image:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=85",
        description:"Polaris is known as the North Star because it lies close to the north celestial pole. It is a Cepheid variable, so its brightness changes in a regular cycle, and it belongs to a multiple-star system.",
        type:"Cepheid Variable Star",
        location:"Ursa Minor constellation",
        mass:"≈ 5–6 solar mass (primary star estimate)",
        distance:"≈ 430 light-years from Earth"
    },

    "V404 Cygni": {
        image:"https://svs.gsfc.nasa.gov/vis/a000000/a004900/a004997/V404_Cyg.00001_print.jpg",
        description:"V404 Cygni is a binary system containing a black hole and a companion star. Gas pulled from the companion forms a hot accretion disk and can produce dramatic X-ray and optical outbursts.",
        type:"Stellar-Mass Black Hole",
        location:"Cygnus constellation",
        mass:"≈ 9 solar mass",
        distance:"≈ 7,800 light-years from Earth"
    },

    "NGC 1277*": {
        image:"https://upload.wikimedia.org/wikipedia/commons/4/4f/M87_black_hole.png",
        description:"NGC 1277 is a compact galaxy in the Perseus Cluster. Its central black hole has been studied because some measurements suggest it may be unusually massive compared with the galaxy's stars. Estimates remain under scientific study.",
        type:"Supermassive Black Hole Candidate",
        location:"Perseus Cluster",
        mass:"Several billion solar mass in some published estimates",
        distance:"≈ 220 million light-years from Earth"
    },

    "LMC X-1": {
        image:"https://svs.gsfc.nasa.gov/vis/a000000/a004900/a004997/LMC_X-1.00001_print.jpg",
        description:"LMC X-1 is a bright X-ray binary in the Large Magellanic Cloud. It contains a black hole orbiting a massive companion star. Gas flowing from the star heats up as it moves toward the black hole and emits X-rays.",
        type:"Stellar-Mass Black Hole",
        location:"Large Magellanic Cloud",
        mass:"≈ 10–11 solar mass",
        distance:"≈ 160,000 light-years from Earth"
    }

};

const fallbackPalettes = {
    "Sagittarius A*":["#090b25","#ff9d32","#fff0bc"],
    "Cygnus X-1":["#081b36","#dc62bb","#f5c4ff"],
    "Messier 87*":["#07152e","#e58b37","#fff0bd"],
    "TON 618":["#170b36","#42b9ff","#d9a6ff"],
    "Phoenix A":["#260b32","#ff5d6c","#ffd18a"],
    "Holmberg 15A*":["#101b3b","#7d75ff","#d6caff"],
    "HLX-1":["#071f2c","#27d7c5","#d2fff5"],
    "Mercury":["#241d1a","#a79a8d","#eee2d2"],
    "Venus":["#3c1e09","#e5a64c","#fff0bd"],
    "Earth":["#061a46","#2aa8ff","#8fffd0"],
    "Mars":["#35140c","#d85b32","#ffd0a0"],
    "Jupiter":["#2b160e","#d29a62","#ffe0b3"],
    "Saturn":["#24190f","#d9b77c","#fff0cc"],
    "Uranus":["#092b3c","#6edbdc","#d7ffff"],
    "Neptune":["#071b4e","#286cff","#b2d2ff"],
    "The Sun":["#401306","#ff8a00","#fff0a8"],
    "Sirius":["#081b3b","#79baff","#ffffff"],
    "Betelgeuse":["#35100a","#e45d39","#ffd0a3"],
    "Polaris":["#101b3b","#d3e3ff","#ffffff"],
    "V404 Cygni":["#260e2a","#e85d8f","#ffd1e7"],
    "NGC 1277*":["#11162f","#9a83d9","#e6d7ff"],
    "LMC X-1":["#251407","#db8735","#ffe0a6"]
};

function makeFallbackImage(objectName){

    const colors=fallbackPalettes[objectName]||["#08152f","#397ac8","#d8eaff"];

    const isBlackHole=/\*|TON 618|HLX-1|V404|LMC X-1/i.test(objectName);
    const isStar=/Sun|Sirius|Betelgeuse|Polaris/i.test(objectName);

    let seed=0;

    for(let i=0;i<objectName.length;i++){
        seed=(seed*31+objectName.charCodeAt(i))>>>0;
    }

    let stars="";

    for(let i=0;i<34;i++){

        seed=(seed*1664525+1013904223)>>>0;
        const x=seed%900;

        seed=(seed*1664525+1013904223)>>>0;
        const y=seed%500;

        const r=((seed>>>8)%3)+1;

        stars+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" opacity=".${5+(seed%5)}"/>`;
    }

    let objectGraphic="";

    if(isBlackHole){

        objectGraphic=`
        <ellipse cx="450" cy="245" rx="190" ry="65"
        fill="none" stroke="${colors[1]}" stroke-width="27"
        opacity=".9" transform="rotate(-18 450 245)"/>

        <ellipse cx="450" cy="245" rx="135" ry="45"
        fill="none" stroke="${colors[2]}" stroke-width="8"
        opacity=".8" transform="rotate(-18 450 245)"/>

        <circle cx="450" cy="245" r="62" fill="#02030a"/>
        `;

    }else if(isStar){

        objectGraphic=`
        <circle cx="450" cy="245" r="150"
        fill="${colors[1]}" opacity=".18"/>

        <circle cx="450" cy="245" r="94"
        fill="${colors[1]}"/>

        <circle cx="420" cy="210" r="28"
        fill="${colors[2]}" opacity=".55"/>
        `;

    }else{

        objectGraphic=`
        <circle cx="450" cy="245" r="125"
        fill="${colors[1]}"/>

        <ellipse cx="410" cy="205" rx="53" ry="25"
        fill="${colors[2]}" opacity=".28"/>

        <path d="M330 265 Q450 320 570 260"
        fill="none" stroke="${colors[2]}"
        stroke-width="12" opacity=".45"/>
        `;
    }

    const safeName=objectName
        .replace(/&/g,"&amp;")
        .replace(/</g,"&lt;")
        .replace(/>/g,"&gt;");

    const svg=`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 500">

        <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="${colors[0]}"/>
                <stop offset="1" stop-color="#030611"/>
            </linearGradient>

            <radialGradient id="glow">
                <stop stop-color="${colors[2]}" stop-opacity=".65"/>
                <stop offset="1" stop-color="${colors[1]}" stop-opacity="0"/>
            </radialGradient>
        </defs>

        <rect width="900" height="500" fill="url(#bg)"/>

        <ellipse cx="450" cy="245" rx="310" ry="210" fill="url(#glow)"/>

        ${stars}

        ${objectGraphic}

        <text x="450" y="455" fill="#ffffff"
        font-size="29" text-anchor="middle"
        font-family="Arial,sans-serif" opacity=".9">
        ${safeName}
        </text>

        <text x="450" y="483" fill="#c9d7ef"
        font-size="13" text-anchor="middle"
        font-family="Arial,sans-serif">
        SPACE ILLUSTRATION
        </text>

    </svg>`;

    return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}

function addImageFallback(img,objectName){

    img.alt=objectName;

    img.onerror=function(){
        this.onerror=null;
        this.src=makeFallbackImage(objectName);
        this.classList.add("image-unavailable");
    };

    if(!img.getAttribute("src")||(img.complete&&img.naturalWidth===0)){

        img.onerror=null;
        img.src=makeFallbackImage(objectName);
        img.classList.add("image-unavailable");
    }
}

function loadCardImages(){

    const usedImageSources=new Set();

    document.querySelectorAll(".item").forEach(card=>{

        const title=card.querySelector("h2");
        const img=card.querySelector("img");

        if(!title||!img)return;

        const objectName=title.textContent.trim();
        const source=img.getAttribute("src");

        if(source&&usedImageSources.has(source)){

            img.onerror=null;
            img.src=makeFallbackImage(objectName);
            img.classList.add("image-unavailable");

        }else if(source){

            usedImageSources.add(source);
            addImageFallback(img,objectName);

        }else{

            addImageFallback(img,objectName);
        }

    });
}

function viewDetails(objectName){

    const object=spaceObjects[objectName];

    if(!object)return;

    const modalImage=document.getElementById("modalImage");

    const matchingCard=[...document.querySelectorAll(".item")].find(card=>
        card.querySelector("h2")?.textContent.trim()===objectName
    );

    const cardImage=matchingCard?.querySelector("img");

    modalImage.onerror=null;
    modalImage.src=cardImage?.src||object.image||makeFallbackImage(objectName);

    addImageFallback(modalImage,objectName);

    document.getElementById("modalTitle").textContent=objectName;
    document.getElementById("modalDescription").textContent=object.description;
    document.getElementById("modalType").textContent=object.type;
    document.getElementById("modalLocation").textContent=object.location;
    document.getElementById("modalMass").textContent=object.mass;
    document.getElementById("modalDistance").textContent=object.distance;

    document.getElementById("detailsModal").style.display="flex";
}

function closeDetails(){

    document.getElementById("detailsModal").style.display="none";

}

window.onclick=function(event){

    const modal=document.getElementById("detailsModal");

    if(event.target===modal){
        closeDetails();
    }

};

loadCardImages();
