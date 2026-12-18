const models = [
  {name:"GPT-4.1", provider:"OpenAI", year:2025, month:"April", modality:"Text + vision", strengths:["Coding","Instruction following","Long context"], description:"Flagship 2025 text and vision model family focused on coding, instructions, and a large context window.", accent:"#5b67f1"},
  {name:"o3", provider:"OpenAI", year:2025, month:"April", modality:"Reasoning", strengths:["Complex reasoning","Coding","Science"], description:"Advanced reasoning model for difficult, multi-step problems and technical work.", accent:"#ec70a9"},
  {name:"o4-mini", provider:"OpenAI", year:2025, month:"April", modality:"Reasoning", strengths:["Fast reasoning","Coding","Efficiency"], description:"Smaller reasoning model designed for fast, cost-efficient technical and analytical tasks.", accent:"#ef9c50"},
  {name:"Claude 4 Opus", provider:"Anthropic", year:2025, month:"May", modality:"Text + vision", strengths:["Complex agents","Coding","Research"], description:"Anthropic's top 2025 model family entry, positioned for demanding agentic and coding workflows.", accent:"#d08453"},
  {name:"Claude 4 Sonnet", provider:"Anthropic", year:2025, month:"May", modality:"Text + vision", strengths:["Coding","Agents","Balanced"], description:"High-performing balance of coding, agentic work, and everyday reasoning.", accent:"#d08453"},
  {name:"Gemini 2.5 Pro", provider:"Google", year:2025, month:"March", modality:"Text + multimodal", strengths:["Reasoning","Multimodal","Long context"], description:"Thinking-oriented multimodal model with strong reasoning and very large context capabilities.", accent:"#4285f4"},
  {name:"Gemini 2.5 Flash", provider:"Google", year:2025, month:"April", modality:"Text + multimodal", strengths:["Speed","Efficiency","Multimodal"], description:"Fast, lower-latency model for multimodal applications where responsiveness matters.", accent:"#34a853"},
  {name:"Veo 3", provider:"Google", year:2025, month:"May", modality:"Video", strengths:["Video generation","Audio","Cinematic"], description:"Generative video model that can create synchronized visuals and audio from prompts.", accent:"#6a62d8"},
  {name:"Llama 4 Maverick", provider:"Meta", year:2025, month:"April", modality:"Text + vision", strengths:["Open weights","Multimodal","General purpose"], description:"Large mixture-of-experts model for open deployment and multimodal applications.", accent:"#1877f2"},
  {name:"Llama 4 Scout", provider:"Meta", year:2025, month:"April", modality:"Text + vision", strengths:["Long context","Open weights","Efficiency"], description:"Open-weight multimodal model emphasizing very long context and efficient deployment.", accent:"#1877f2"},
  {name:"Qwen3", provider:"Alibaba", year:2025, month:"April", modality:"Text + code", strengths:["Reasoning","Coding","Open weights"], description:"Hybrid-thinking model family spanning dense and mixture-of-experts variants.", accent:"#7c5cff"},
  {name:"Mistral Medium 3", provider:"Mistral", year:2025, month:"May", modality:"Text + vision", strengths:["Efficiency","Enterprise","Coding"], description:"Multimodal model positioned for capable and economical enterprise use.", accent:"#ef7027"},
  {name:"Grok 3", provider:"xAI", year:2025, month:"February", modality:"Text", strengths:["Reasoning","Science","Search"], description:"Large xAI model emphasizing reasoning, real-time context, and technical tasks.", accent:"#20242c"},
  {name:"Grok 3 Mini", provider:"xAI", year:2025, month:"February", modality:"Reasoning", strengths:["Fast reasoning","Efficiency","Math"], description:"Compact reasoning-oriented variant for faster and lower-cost analysis.", accent:"#20242c"},
  {name:"DeepSeek-R1", provider:"DeepSeek", year:2025, month:"January", modality:"Reasoning", strengths:["Math","Coding","Reasoning"], description:"Open reasoning model trained around verifiable, step-by-step problem solving.", accent:"#5a70ef"},
  {name:"DeepSeek-V3", provider:"DeepSeek", year:2024, month:"December", modality:"Text", strengths:["Coding","Open weights","Value"], description:"Mixture-of-experts language model designed for strong general and coding performance.", accent:"#5a70ef"},
  {name:"Sora", provider:"OpenAI", year:2024, month:"December", modality:"Video", strengths:["Video generation","Visual consistency","Cinematic"], description:"Text-to-video generation system for producing and editing cinematic visual sequences.", accent:"#5b67f1"},
  {name:"Claude 3.5 Sonnet", provider:"Anthropic", year:2024, month:"June", modality:"Text + vision", strengths:["Coding","Agents","Writing"], description:"Popular coding and agentic workhorse from Anthropic's 3.5 family.", accent:"#d08453"},
  {name:"GPT-4o", provider:"OpenAI", year:2024, month:"May", modality:"Text + vision + audio", strengths:["Multimodal","Voice","General"], description:"OpenAI's natively multimodal omni model across text, vision, and audio.", accent:"#42c4d8"},
  {name:"Gemini 1.5 Pro", provider:"Google", year:2024, month:"February", modality:"Text + multimodal", strengths:["Long context","Video","Documents"], description:"Multimodal model notable for very long-context document, audio, and video understanding.", accent:"#4285f4"},
  {name:"Llama 3.1 405B", provider:"Meta", year:2024, month:"July", modality:"Text", strengths:["Open weights","General reasoning","Multilingual"], description:"Large open-weight model from Meta aimed at competitive general-purpose capabilities.", accent:"#1877f2"},
  {name:"Mixtral 8x22B", provider:"Mistral", year:2024, month:"April", modality:"Text", strengths:["Open weights","Coding","Efficiency"], description:"Sparse mixture-of-experts model for general and code-oriented workloads.", accent:"#ef7027"},
  {name:"Claude 3 Opus", provider:"Anthropic", year:2024, month:"March", modality:"Text + vision", strengths:["Reasoning","Writing","Complex work"], description:"Anthropic's most capable model in the Claude 3 generation.", accent:"#d08453"},
  {name:"GPT-4", provider:"OpenAI", year:2023, month:"March", modality:"Text + vision", strengths:["Reasoning","Coding","General"], description:"Major multimodal-capable frontier model that established a broad language-model baseline.", accent:"#5b67f1"},
  {name:"Llama 2", provider:"Meta", year:2023, month:"July", modality:"Text", strengths:["Open weights","Chat","Customization"], description:"Open-weight model family that accelerated on-premises and fine-tuned deployments.", accent:"#1877f2"},
  {name:"Stable Diffusion XL", provider:"Stability AI", year:2023, month:"July", modality:"Image", strengths:["Image generation","Control","Open weights"], description:"Open image-generation model known for customizable and high-resolution visuals.", accent:"#9b59b6"},
  {name:"PaLM 2", provider:"Google", year:2023, month:"May", modality:"Text", strengths:["Multilingual","Reasoning","Code"], description:"Google's advanced language model family behind a range of 2023 products.", accent:"#4285f4"},
  {name:"Claude 2", provider:"Anthropic", year:2023, month:"July", modality:"Text", strengths:["Long documents","Writing","Safety"], description:"Anthropic model focused on useful, steerable, and extended-document work.", accent:"#d08453"},
  {name:"Midjourney v5", provider:"Midjourney", year:2023, month:"March", modality:"Image", strengths:["Artistic image","Photography","Prompt fidelity"], description:"Highly visual image-generation system popular for artistic and photographic results.", accent:"#ef9c50"},
  {name:"Stable Diffusion", provider:"Stability AI", year:2022, month:"August", modality:"Image", strengths:["Open image generation","Customization","ComfyUI"], description:"Open text-to-image system that enabled local, extensible image-generation workflows.", accent:"#9b59b6"},
  {name:"PaLM", provider:"Google", year:2022, month:"April", modality:"Text", strengths:["Few-shot","Reasoning","Code"], description:"Large language model demonstrating strong few-shot and reasoning capabilities.", accent:"#4285f4"},
  {name:"DALL·E 2", provider:"OpenAI", year:2022, month:"April", modality:"Image", strengths:["Image generation","Editing","Concepts"], description:"Diffusion-based image model supporting prompt generation and inpainting workflows.", accent:"#5b67f1"},
  {name:"GPT-3", provider:"OpenAI", year:2020, month:"June", modality:"Text", strengths:["Few-shot","General text","APIs"], description:"Large generative language model that helped establish prompt-based AI applications.", accent:"#5b67f1"},
  {name:"T5", provider:"Google", year:2019, month:"October", modality:"Text", strengths:["Text-to-text","Transfer learning","Research"], description:"Unified encoder-decoder model that framed NLP tasks as text-to-text problems.", accent:"#4285f4"},
  {name:"BERT", provider:"Google", year:2018, month:"October", modality:"Text", strengths:["Understanding","Classification","Search"], description:"Bidirectional Transformer that reshaped text representation and fine-tuning in NLP.", accent:"#4285f4"}
];

const filters = ["All", "Coding", "Reasoning", "Multimodal", "Video", "Image", "Open weights"];
let activeFilter = "All";

const $ = (selector) => document.querySelector(selector);

function matchesFilter(model, filter) {
  if (filter === "All") return true;
  if (filter === "Open weights") return model.strengths.includes("Open weights");
  if (filter === "Multimodal") return /vision|multimodal|audio|Video/i.test(model.modality);
  if (filter === "Reasoning") return model.strengths.includes("Reasoning") || model.modality === "Reasoning";
  return model.strengths.includes(filter) || model.modality.includes(filter);
}

function renderFilters() {
  $("#filterRow").innerHTML = filters.map(filter =>
    `<button class="filter ${filter === activeFilter ? "active" : ""}" data-filter="${filter}" type="button">${filter}</button>`
  ).join("");
  document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      renderFilters();
      render();
    });
  });
}

function render() {
  const query = $("#searchInput").value.trim().toLowerCase();
  let filtered = models.filter(model => {
    const searchable = [model.name, model.provider, model.modality, model.description, ...model.strengths].join(" ").toLowerAll();
    return matchesFilter(model, activeFilter) && searchable.includes(query);
  });

  const sort = $("#sortSelect").value;
  filtered.sort((a, b) => sort === "name"
    ? a.name.localeCompare(b.name)
    : sort === "oldest"
      ? (a.year - b.year) || a.name.localeCompare(b.name)
      : (b.year - a.year) || b.name.localeCompare(a.name));

  $("#resultHeading").textContent = activeFilter === "All" ? "Notable models" : `${activeFilter} models`;
  $("#emptyState").hidden = filtered.length > 0;

  const timeline = $("#timeline");
  timeline.innerHTML = "";

  if (sort === "oldest" || sort === "newest") {
    const years = [...new Set(filtered.map(model => model.year))].sort((a,b) => sort === "oldest" ? a-b : b-a);
    years.forEach(year => {
      const group = document.createElement("section");
      group.className = "year-group";
      const yearModels = filtered.filter(model => model.year === year);
      group.innerHTML = `<div class="year">${year}</div><div class="cards">${yearModels.map(card).join("")}</div>`;
      timeline.appendChild(group);
    });
  } else {
    const group = document.createElement("section");
    group.className = "year-group";
    group.innerHTML = `<div class="year">A–Z</div><div class="cards">${filtered.map(card).join("")}</div>`;
    timeline.appendChild(group);
  }
}

function card(model) {
  const strengths = model.strengths.map((strength, index) =>
    `<span class="strength ${index === 0 ? "primary" : ""}">${strength}</span>`
  ).join("");
  return `<article class="model-card" style="--accent:${model.accent}">
    <div class="card-top">
      <div><div class="provider">${model.provider}</div><h3>${model.name}</h3></div>
      <span class="modality">${model.modality}</span>
    </div>
    <p class="description">${model.description}</p>
    <div class="strengths">${strengths}</div>
  </article>`;
}

String.prototype.toLowerAll = function () { return this.toLowerCase(); };

$("#searchInput").addEventListener("input", render);
$("#sortSelect").addEventListener("change", render);

$("#heroStats").innerHTML = `
  <div class="stat"><strong>${models.length}</strong><span>models shown</span></div>
  <div class="stat"><strong>${new Set(models.map(model => model.provider)).size}</strong><span>providers</span></div>
  <div class="stat"><strong>${new Set(models.map(model => model.modality)).size}</strong><span>modalities</span></div>`;

renderFilters();
render();
