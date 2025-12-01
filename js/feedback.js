// ================= FEEDBACK FORM INTERACTION =================
(() => {
    const toggleBtn = document.getElementById("feedback-toggle");
    const feedbackBox = document.getElementById("feedback-container");
    const closeBtn = document.getElementById("close-feedback");
    const homeBtn = document.getElementById("return-home");
  
    if (!toggleBtn || !feedbackBox) return;
  
    // Toggle popup
    toggleBtn.addEventListener("click", () => {
      feedbackBox.style.display = feedbackBox.style.display === "block" ? "none" : "block";
    });
  
    // Close popup
    closeBtn && closeBtn.addEventListener("click", () => {
      feedbackBox.style.display = "none";
    });
  
    // Return home
    homeBtn && homeBtn.addEventListener("click", () => {
      const home = homeBtn.dataset.home;
      if (home) window.location.href = home;
    });
  
    // Prevent accidental backspace closing form
    document.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !["INPUT", "TEXTAREA"].includes(e.target.tagName)) {
        e.preventDefault();
      }
    });
  })();
  