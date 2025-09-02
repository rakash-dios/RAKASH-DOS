// Small animation effect for skills
document.addEventListener("DOMContentLoaded", () => {
  const skills = document.querySelectorAll(".skill");

  skills.forEach((skill, index) => {
    setTimeout(() => {
      skill.style.opacity = "1";
      skill.style.transform = "scale(1.1)";
      setTimeout(() => {
        skill.style.transform = "scale(1)";
      }, 400);
    }, index * 300);
  });
});