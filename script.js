const careerData = {
  diploma: `
  <h2>Diploma Courses (After 10th)</h2>
  <p>Diploma ek technical course hota hai jo 10th ke baad kiya ja sakta hai.</p>
  <ul>
    <li>Diploma in Mechanical Engineering</li>
    <li>Diploma in Civil Engineering</li>
    <li>Diploma in Electrical Engineering</li>
    <li>Diploma in Computer Engineering</li>
  </ul>
  <p>Duration: 3 Years</p>
  <p>Placement: IT companies, factories, private firms</p>
  `,

  upsc: `
  <h2>UPSC (Union Public Service Commission)</h2>
  <p>UPSC India ka top competitive exam hai.</p>
  <ul>
    <li>IAS – District Collector</li>
    <li>IPS – Police Officer</li>
    <li>IFS – Foreign Service</li>
  </ul>
  <p>Exam Stages: Prelims, Mains, Interview</p>
  `,

  jee: `
  <h2>JEE (Engineering Entrance Exam)</h2>
  <p>JEE exam se IIT, NIT aur top engineering colleges milte hain.</p>
  <ul>
    <li>JEE Main</li>
    <li>JEE Advanced</li>
  </ul>
  <p>Career: Engineer, Software Developer, Scientist</p>
  `,

  neet: `
  <h2>NEET (Medical Entrance Exam)</h2>
  <p>Doctor banne ke liye NEET clear karna hota hai.</p>
  <ul>
    <li>MBBS</li>
    <li>BDS</li>
    <li>Ayush Courses</li>
  </ul>
  <p>Career: Doctor, Surgeon, Medical Officer</p>
  `,

  college: `
  <h2>Colleges Information</h2>
  <p>Colleges students ko education aur placement provide karte hain.</p>
  <ul>
    <li>IIT – High placement, top ranking</li>
    <li>NIT – Government engineering colleges</li>
    <li>Private Colleges – Skill based education</li>
  </ul>
  `,

  after12: `
  <h2>Courses After 12th</h2>
  <ul>
    <li>B.Tech / BE</li>
    <li>B.Sc / B.Com / B.A</li>
    <li>MBBS</li>
    <li>BCA</li>
    <li>CA</li>
  </ul>
  `
};

function searchCareer() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const resultBox = document.getElementById("result");

  if (careerData[input]) {
    resultBox.innerHTML = careerData[input];
  } else {
    resultBox.innerHTML = "<h2>No data found</h2><p>Please try: diploma, upsc, jee, neet, college, after12</p>";
  }
}
