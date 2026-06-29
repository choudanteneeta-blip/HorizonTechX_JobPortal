function goHome(){
window.location.href="Home.html";
}
function goLogin(){
window.location.href="Login.html";
}
function goRegistration(){
window.location.href="Registration.html";
}
function saveJob(){
let user = JSON.parse(localStorage.getItem("loginUser"));
if(!user){
alert("Please Login First");
return;
}
let job = {
company: document.getElementById("company").value,
role: document.getElementById("role").value,
skills: document.getElementById("skills").value,
salary: document.getElementById("salary").value,
experience: document.getElementById("experience").value,
location: document.getElementById("location").value,
email:user.email
};
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
if(!Array.isArray(jobs)){
jobs=[];
}
jobs.push(job);
localStorage.setItem("jobs",JSON.stringify(jobs));
alert("Job Posted Successfully");
window.location.href="Jobs.html";
}
function displayJobs(){
let user = JSON.parse(localStorage.getItem("loginUser"));
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
if(!Array.isArray(jobs)){
jobs=[];
}
let userJobs = jobs.filter(j=>j.email===user.email);
let output="";
userJobs.forEach((job,index)=>{
output+=`
<div class="jobCard">
<h2>${job.company}</h2>
<p>Role : ${job.role}</p>
<p>Skills : ${job.skills}</p>
<p>Salary : ${job.salary}</p>
<p>Experience : ${job.experience}</p>
<p>Location : ${job.location}</p>
<div class="buttons">
<button onclick="editJob(${index})">Edit</button>
<button onclick="deleteJob(${index})">Delete</button>
</div>
</div>
`;
});
document.getElementById("jobs").innerHTML=output;
}
function displayHomeJobs(){
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
if(!Array.isArray(jobs)){
jobs=[];
}
let output="";
jobs.forEach((job,index)=>{
output+=`
<div class="jobCard">
<h2>${job.company}</h2>
<p>Role : ${job.role}</p>
<p>Skills : ${job.skills}</p>
<p>Salary : ${job.salary}</p>
<p>Location : ${job.location}</p>
<button onclick="applyJob(${index})">
Apply Job
</button>
</div>
`;
});
document.getElementById("jobs").innerHTML=output;
}
function showCompanies(){
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
if(!Array.isArray(jobs)){
jobs=[];
}
let companies=[];
jobs.forEach(j=>{
if(j.company && !companies.includes(j.company)){
companies.push(j.company);
}
});
let output="";
companies.forEach(c=>{
output+=`
<div class="card" onclick="showCompanyJobs('${c}')">
${c}
</div>
`;
});
document.getElementById("companyList").innerHTML=output;
document.getElementById("jobs").innerHTML="";
document.getElementById("jobs").style.display="none";
}
function showCompanyJobs(company){
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
let filtered = jobs.filter(j=>
j.company.toLowerCase().trim() === company.toLowerCase().trim()
);
let output="";
filtered.forEach(job=>{
output+=`
<div class="jobCard">
<h2>${job.company}</h2>
<p>Role : ${job.role}</p>
<p>Skills : ${job.skills}</p>
<p>Salary : ${job.salary}</p>
<p>Location : ${job.location}</p>
<button onclick="applyJob(${jobs.indexOf(job)})">
Apply Job
</button>
</div>
`;
});
document.getElementById("jobs").style.display="grid";
document.getElementById("jobs").innerHTML=output;
}
function editJob(index){
let user=JSON.parse(localStorage.getItem("loginUser"));
let jobs=JSON.parse(localStorage.getItem("jobs")) || [];
let userJobs=jobs.filter(j=>j.email===user.email);
let job=userJobs[index];
job.company=prompt("Company",job.company);
job.role=prompt("Role",job.role);
job.skills=prompt("Skills",job.skills);
job.salary=prompt("Salary",job.salary);
job.experience=prompt("Experience",job.experience);
job.location=prompt("Location",job.location);
localStorage.setItem("jobs",JSON.stringify(jobs));
displayJobs();
}
function deleteJob(index){
let user=JSON.parse(localStorage.getItem("loginUser"));
let jobs=JSON.parse(localStorage.getItem("jobs")) || [];
let userJobs=jobs.filter(j=>j.email===user.email);
let remove=userJobs[index];
let finalJobs=jobs.filter(j=>j!==remove);
localStorage.setItem("jobs",JSON.stringify(finalJobs));
displayJobs();
}
function applyJob(index){
let user=JSON.parse(localStorage.getItem("loginUser"));
let jobs=JSON.parse(localStorage.getItem("jobs")) || [];
let job=jobs[index];
let applications=JSON.parse(localStorage.getItem("applications")) || [];
applications.push({
company:job.company,
role:job.role,
user:user.name,
email:user.email
});
localStorage.setItem("applications",JSON.stringify(applications));
alert("Job Applied Successfully");
showNotificationCount();
}
if(document.getElementById("jobs")){
if(window.location.href.includes("Home.html")){
displayHomeJobs();
}
}
function showNotificationCount(){
let apps=JSON.parse(localStorage.getItem("applications")) || [];
if(document.getElementById("count")){
document.getElementById("count").innerHTML=apps.length;
}
}
showNotificationCount();
let sliderImages=document.querySelectorAll(".slider img");
let slideIndex=0;
let timer;
if(sliderImages.length>0){
function changeSlide(){
sliderImages.forEach(img=>{
img.style.display="none";
});
sliderImages[slideIndex].style.display="block";
slideIndex++;
if(slideIndex>=sliderImages.length){
slideIndex=0;
}
}
function startSlider(){
timer=setInterval(changeSlide,1500);
}
function stopSlider(){
clearInterval(timer);
}
let sliderBox=document.querySelector(".slider");
sliderImages.forEach((img,index)=>{
if(index!==0){
img.style.display="none";
}
});
if(sliderBox){
sliderBox.addEventListener("mouseenter",stopSlider);
sliderBox.addEventListener("mouseleave",startSlider);
startSlider();
}
}
function showAllData(){
console.clear();
console.log("===== REGISTER USERS =====");
console.log(JSON.parse(localStorage.getItem("users")));
console.log("===== LOGIN USER =====");
console.log(JSON.parse(localStorage.getItem("loginUser")));
console.log("===== POSTED JOBS =====");
console.log(JSON.parse(localStorage.getItem("jobs")));
console.log("===== APPLIED JOBS =====");
console.log(JSON.parse(localStorage.getItem("applications")));
}
showAllData();