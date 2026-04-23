const courseData = [
  {
    name: "Roots Disc Golf Course",
    city: "Salt Lake City",
    region: "Northern Utah",
    holes: 18,
    difficulty: "Easy to moderate",
    vibe: "City park, grass fairways, mature trees",
    description:
      "A popular Salt Lake course with flat walking, mature trees, and a mix of approachable lines plus a few longer holes.",
    lat: 40.795712,
    lng: -111.938423,
    source: "UDisc / PDGA",
  },
  {
    name: "Creekside Park",
    city: "Millcreek",
    region: "Wasatch Front",
    holes: 18,
    difficulty: "Moderate",
    vibe: "Creek corridors and technical park golf",
    description:
      "A well-liked Wasatch Front course known for park-style shot shaping and a stronger technical feel than many beginner layouts.",
    lat: 40.6995,
    lng: -111.8277,
    source: "UDisc",
  },
  {
    name: "Jolley's Ranch",
    city: "Springville",
    region: "Utah Valley",
    holes: 18,
    difficulty: "Moderate to hard",
    vibe: "Mountain terrain, elevation, pine-lined fairways",
    description:
      "One of Utah's signature mountain courses with scenic elevation change and a more demanding overall round.",
    lat: 40.1241,
    lng: -111.4879,
    source: "UDisc",
  },
  {
    name: "The Fort",
    city: "Ogden",
    region: "Northern Utah",
    holes: 18,
    difficulty: "Moderate to very hard",
    vibe: "Scenic championship-style layout",
    description:
      "A top-rated Utah destination that rewards control, distance, and smart placement across a big scenic property.",
    lat: 41.2412,
    lng: -111.9007,
    source: "UDisc",
  },
  {
    name: "Thunderbird Gardens DGC",
    city: "Cedar City",
    region: "Southern Utah",
    holes: 18,
    difficulty: "Easy to moderate",
    vibe: "High desert scenery and beginner-friendly lines",
    description:
      "A southern Utah favorite that is friendly to newer players while still offering a fun and scenic full round.",
    lat: 37.6775,
    lng: -113.0604,
    source: "UDisc",
  },
  {
    name: "Base Camp Adventure - Hayduke Course",
    city: "Moab",
    region: "Eastern Utah",
    holes: 18,
    difficulty: "Moderate",
    vibe: "Red rock views and destination golf",
    description:
      "A memorable Moab-area course with dramatic scenery that makes it feel more like an adventure stop than a quick park round.",
    lat: 38.5733,
    lng: -109.5498,
    source: "UDisc",
  },
  {
    name: "Solitude Mountain Resort Disc Golf",
    city: "Solitude",
    region: "Wasatch Mountains",
    holes: 18,
    difficulty: "Moderate",
    vibe: "Lift-access mountain shots and alpine scenery",
    description:
      "A high-elevation mountain course that starts near the top of the resort and plays back down through big-view terrain.",
    lat: 40.6193,
    lng: -111.8449,
    source: "Solitude Mountain Resort",
  },
  {
    name: "Brighton Resort Disc Golf",
    city: "Brighton",
    region: "Wasatch Mountains",
    holes: 18,
    difficulty: "Technical to advanced",
    vibe: "Forest shots, ski runs, and elevation",
    description:
      "Brighton mixes tight wooded lines with open downhill opportunities, giving players a distinct mountain resort round.",
    lat: 40.5981,
    lng: -111.8218,
    source: "Brighton Resort",
  },
];

const tableauPublicUrl = "";

const courseGrid = document.getElementById("course-grid");
const courseList = document.getElementById("course-list");
const tableauEmbed = document.getElementById("tableau-embed");

function renderCourses() {
  courseGrid.innerHTML = courseData
    .map(
      (course) => `
        <article class="course-card">
          <span class="pill">${course.region}</span>
          <h3>${course.name}</h3>
          <p class="course-city">${course.city}, Utah</p>
          <p class="course-description">${course.description}</p>
          <div class="course-meta">
            <span>${course.holes} holes</span>
            <span>${course.difficulty}</span>
          </div>
          <p class="course-meta">${course.vibe}</p>
        </article>
      `
    )
    .join("");

  courseList.innerHTML = courseData
    .map(
      (course) => `
        <div class="course-list-item">
          <strong>${course.name}</strong>
          <span>${course.city}</span>
          <div class="course-meta">${course.holes} holes - ${course.difficulty}</div>
        </div>
      `
    )
    .join("");
}

function renderTableauEmbed() {
  if (!tableauPublicUrl) {
    tableauEmbed.innerHTML = `
      <div>
        <strong>Tableau Public URL not added yet</strong>
        <p>
          To embed a Tableau map here, paste your Tableau Public share link into
          <code>tableauPublicUrl</code> inside <code>script.js</code>.
        </p>
      </div>
    `;
    return;
  }

  tableauEmbed.innerHTML = `
    <iframe
      title="DiscDrive Tableau Map"
      src="${tableauPublicUrl}"
      loading="lazy"
      allowfullscreen
    ></iframe>
  `;
}

function initializeMap() {
  const map = L.map("utah-map", {
    scrollWheelZoom: true,
  }).setView([39.45, -111.75], 7);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  courseData.forEach((course) => {
    const popupContent = `
      <strong>${course.name}</strong><br>
      ${course.city}, Utah<br>
      ${course.holes} holes - ${course.difficulty}<br>
      ${course.vibe}
    `;

    L.marker([course.lat, course.lng])
      .addTo(map)
      .bindPopup(popupContent);
  });
}

renderCourses();
renderTableauEmbed();
initializeMap();
