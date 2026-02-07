let toggle = document.querySelector(".toggle-theme");
toggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');

    if
    (document.body.classList.contains("dark"))
    {
        toggle.innerHTML = "🌙";
     } else{
        toggle.innerHTML = "☀️";
        }
    });


const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
