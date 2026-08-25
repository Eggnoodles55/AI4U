const recommendations = {
  default: {
    title: "Here’s your best starting point.",
    primary: { name: "Gamma", tagline: "Turn ideas into beautiful stories.", reason: "A fast, polished way to get from a blank page to a shareable presentation.", score: 95, tags: ["Free plan", "Easy to learn", "Web"] },
    support: [["ChatGPT", "Plan and sharpen your ideas", "mini-green", "✦"], ["Canva", "Finish visuals in minutes", "mini-red", "C"], ["Grammarly", "Give the final copy a polish", "mini-blue", "G"]]
  },
  study: {
    title: "Your focused study stack is ready.",
    primary: { name: "NotebookLM", tagline: "Make your sources work harder.", reason: "Bring your lecture notes and reading together to get grounded explanations, revision notes, and practice questions.", score: 96, tags: ["Free plan", "Source-grounded", "Web"] },
    support: [["ChatGPT", "Break down difficult ideas", "mini-green", "✦"], ["Quizlet", "Turn notes into active recall", "mini-blue", "Q"], ["Grammarly", "Polish assignments before you submit", "mini-pink", "G"]]
  },
  design: {
    title: "Your creative stack is ready.",
    primary: { name: "Canva", tagline: "Make designs without the learning curve.", reason: "The most approachable way to turn a concept into social posts, posters, presentations, and brand assets.", score: 94, tags: ["Free plan", "Templates", "Web & mobile"] },
    support: [["ChatGPT", "Shape a strong creative brief", "mini-green", "✦"], ["Adobe Firefly", "Generate fresh visual ideas", "mini-red", "F"], ["CapCut", "Turn designs into short video", "mini-blue", "C"]]
  },
  code: {
    title: "Your build stack is ready.",
    primary: { name: "Cursor", tagline: "Build software with an AI pair programmer.", reason: "A capable coding environment that understands your project and helps you go from an idea to a working first version.", score: 93, tags: ["Beginner friendly", "Codebase-aware", "Mac & Windows"] },
    support: [["ChatGPT", "Plan features and solve blockers", "mini-green", "✦"], ["v0", "Sketch polished UI ideas", "mini-pink", "v"], ["Vercel", "Put your work online", "mini-blue", "V"]]
  },
  business: {
    title: "Your business stack is ready.",
    primary: { name: "ChatGPT", tagline: "Your versatile thinking partner.", reason: "Start with the tool that can help you plan, write, research, and improve nearly every early-stage business task.", score: 94, tags: ["Free plan", "Versatile", "Web & mobile"] },
    support: [["Canva", "Create a brand that looks ready", "mini-red", "C"], ["Notion AI", "Keep plans and tasks in one place", "mini-pink", "N"], ["Perplexity", "Research your market quickly", "mini-blue", "P"]]
  }
};

function inferCategory(text) {
  const value = text.toLowerCase();
  if (/(study|learn|revise|revision|essay|dissertation|university|school|exam|notes|research)/.test(value)) return "study";
  if (/(design|image|photo|logo|poster|visual|creative|art|brand)/.test(value)) return "design";
  if (/(code|website|app|program|build|developer|software)/.test(value)) return "code";
  if (/(business|market|marketing|sell|startup|social media|customer|email)/.test(value)) return "business";
  return "default";
}

function renderRecommendation(query) {
  const data = recommendations[inferCategory(query)];
  document.querySelector("#result-title").textContent = data.title;
  document.querySelector("#primary-name").textContent = data.primary.name;
  document.querySelector("#primary-tagline").textContent = data.primary.tagline;
  document.querySelector("#primary-reason").textContent = data.primary.reason;
  document.querySelector(".match-score").innerHTML = `<b>${data.primary.score}</b>% match`;
  document.querySelector("#primary-tags").innerHTML = data.primary.tags.map(tag => `<span>${tag}</span>`).join("");
  document.querySelector("#supporting-tools").innerHTML = data.support.map(([name, description, color, symbol]) => `
    <article class="supporting-tool"><span class="mini-logo ${color}">${symbol}</span><div><h3>${name}</h3><p>${description}</p></div><span>→</span></article>
  `).join("");
  document.querySelector("#results").hidden = false;
  document.querySelector("#results").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#search-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#task-input");
  const query = input.value.trim();
  if (!query) {
    input.focus();
    input.setAttribute("placeholder", "Tell us what you want to do first…");
    return;
  }
  renderRecommendation(query);
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.querySelector("#task-input");
    input.value = button.dataset.prompt;
    renderRecommendation(input.value);
  });
});

document.querySelectorAll("[data-scroll-to-search]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#search-area").scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => document.querySelector("#task-input").focus(), 450);
  });
});

document.querySelector("#reset-search").addEventListener("click", () => {
  document.querySelector("#results").hidden = true;
  document.querySelector("#task-input").value = "";
  document.querySelector("#search-area").scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => document.querySelector("#task-input").focus(), 450);
});

document.querySelector("#year").textContent = new Date().getFullYear();
