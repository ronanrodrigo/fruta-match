const FALLBACK_FRUITS = [
  { name: "Manga", family: "Fruta tropical", description: "Doce, suculenta e cheia de sol.", emoji: "🥭", color: "#e9562b" },
  { name: "Pitaya", family: "Fruta exótica", description: "Crocante, delicada e cheia de contraste.", emoji: "🐉", color: "#e596a7" },
  { name: "Carambola", family: "Fruta tropical", description: "Leve, refrescante e com formato de estrela.", emoji: "⭐", color: "#f2b90d" },
  { name: "Physalis", family: "Fruta exótica", description: "Pequena, cítrica e surpreendente.", emoji: "🟠", color: "#e98d27" },
  { name: "Jabuticaba", family: "Fruta brasileira", description: "Intensa, doce e direto do tronco.", emoji: "🫐", color: "#3155e7" },
  { name: "Romã", family: "Fruta mediterrânea", description: "Sementes brilhantes e sabor marcante.", emoji: "🍎", color: "#b8323d" },
  { name: "Figo", family: "Fruta mediterrânea", description: "Macio, perfumado e naturalmente doce.", emoji: "🫒", color: "#8575a9" },
  { name: "Kiwi", family: "Fruta de clima temperado", description: "Ácido, verde e cheio de textura.", emoji: "🥝", color: "#6c9c5b" },
  { name: "Caju", family: "Fruta brasileira", description: "Aromático, tropical e impossível de ignorar.", emoji: "🍐", color: "#e07b25" },
  { name: "Graviola", family: "Fruta tropical", description: "Cremosa, perfumada e bem brasileira.", emoji: "🍈", color: "#78a966" },
  { name: "Acerola", family: "Fruta brasileira", description: "Pequena, vibrante e muito refrescante.", emoji: "🍒", color: "#d83f3f" },
  { name: "Tamarindo", family: "Fruta tropical", description: "Agridoce, intenso e cheio de personalidade.", emoji: "🫘", color: "#8e5b42" },
  { name: "Lichia", family: "Fruta exótica", description: "Floral, suculenta e com perfume delicado.", emoji: "🍒", color: "#e77b83" },
  { name: "Nectarina", family: "Fruta de clima temperado", description: "Casca lisa, perfume doce e muita suculência.", emoji: "🍑", color: "#f19a4d" },
  { name: "Pêssego", family: "Fruta de clima temperado", description: "Aveludado, macio e ensolarado.", emoji: "🍑", color: "#e89b7d" },
  { name: "Pera", family: "Fruta de clima temperado", description: "Suave, crocante e levemente floral.", emoji: "🍐", color: "#a9b84f" },
  { name: "Uva", family: "Fruta de clima temperado", description: "Pequena, doce e perfeita para compartilhar.", emoji: "🍇", color: "#7952a8" },
  { name: "Amora", family: "Fruta silvestre", description: "Ácida, suculenta e de cor profunda.", emoji: "🫐", color: "#5b4389" },
  { name: "Framboesa", family: "Fruta silvestre", description: "Aromática, delicada e cheia de acidez.", emoji: "🍓", color: "#d94e69" },
  { name: "Mirtilo", family: "Fruta silvestre", description: "Doce, redondo e com toque selvagem.", emoji: "🫐", color: "#456bc4" },
  { name: "Tangerina", family: "Fruta cítrica", description: "Fácil de descascar e impossível de não perfumar.", emoji: "🍊", color: "#e7862c" },
  { name: "Toranja", family: "Fruta cítrica", description: "Amarga na medida e muito refrescante.", emoji: "🍊", color: "#ef8e69" },
  { name: "Lima", family: "Fruta cítrica", description: "Ácida, perfumada e essencial para refrescar.", emoji: "🍋", color: "#a8b83c" },
  { name: "Coco", family: "Fruta tropical", description: "Água fresca, polpa macia e clima de férias.", emoji: "🥥", color: "#79a887" },
  { name: "Maracujá", family: "Fruta tropical", description: "Azedinho, perfumado e cheio de sementes.", emoji: "🟡", color: "#e7b72d" },
  { name: "Mamão", family: "Fruta tropical", description: "Macio, alaranjado e delicadamente doce.", emoji: "🍊", color: "#ee8c45" },
  { name: "Melão", family: "Fruta tropical", description: "Leve, fresco e perfeito para dias quentes.", emoji: "🍈", color: "#8cb85a" },
  { name: "Melancia", family: "Fruta tropical", description: "Crocante, gelada e feita para o verão.", emoji: "🍉", color: "#df5965" },
  { name: "Caqui", family: "Fruta de clima temperado", description: "Sedoso, doce e com cor de outono.", emoji: "🟠", color: "#e17c2e" },
  { name: "Uxi", family: "Fruta amazônica", description: "Exótico, cremoso e com sabor de descoberta.", emoji: "🟡", color: "#c89a32" }
];

const state = {
  fruits: [],
  index: 0,
  history: JSON.parse(localStorage.getItem("fruta-match-history") || "[]"),
  dragging: false,
  startX: 0,
  currentX: 0,
  locked: false,
  pendingFruit: null,
  pendingDirection: "right"
};

const $ = (selector) => document.querySelector(selector);
const card = $("#fruitCard");
const ratingModal = $("#ratingModal");
const historyDrawer = $("#historyDrawer");
const toast = $("#toast");

function normalizeFruit(item, index) {
  const name = item.name || item.genus || `Fruta ${index + 1}`;
  return {
    name,
    family: item.family || item.order || "Fruta para descobrir",
    description: item.description || "Um sabor novo esperando por você.",
    emoji: item.emoji || ["🍊", "🍓", "🥝", "🍑", "🍇"][index % 5],
    color: item.color || ["#e9562b", "#3155e7", "#f2b90d", "#479a71"][index % 4]
  };
}

function getRandomizedFallback() {
  return [...FALLBACK_FRUITS].sort(() => Math.random() - 0.5);
}

async function loadFruits() {
  try {
    const response = await fetch("https://www.fruityvice.com/api/fruit/all", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("API indisponível");
    const apiFruits = await response.json();
    if (!Array.isArray(apiFruits) || apiFruits.length < 5) throw new Error("Resposta incompleta");
    state.fruits = apiFruits.map(normalizeFruit).sort(() => Math.random() - 0.5);
    showToast("Frutas carregadas pela Fruityvice.");
  } catch (error) {
    state.fruits = getRandomizedFallback();
    showToast("Modo teste ativado: 30 frutas prontas para descobrir.");
  }
  $("#progressTotal").textContent = String(state.fruits.length).padStart(2, "0");
  renderFruit();
  updateStats();
}

function renderFruit() {
  if (!state.fruits.length) return;
  const fruit = state.fruits[state.index];
  card.style.background = fruit.color;
  $("#fruitName").textContent = fruit.name;
  $("#fruitFamily").textContent = fruit.family.toUpperCase();
  $("#fruitDescription").textContent = fruit.description;
  $("#fruitIllustration").textContent = fruit.emoji;
  $("#fruitIndex").textContent = `${String(state.index + 1).padStart(2, "0")} / ${String(state.fruits.length).padStart(2, "0")}`;
  card.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
  card.style.opacity = "1";
  state.locked = false;
}

function updateStats() {
  const total = state.fruits.length || 30;
  const tasted = state.history.length;
  const liked = state.history.filter((item) => item.rating === 3).length;
  const remaining = Math.max(total - tasted, 0);
  $("#progressCount").textContent = String(tasted).padStart(2, "0");
  $("#progressTotal").textContent = String(total).padStart(2, "0");
  $("#progressBar").style.width = `${Math.min((tasted / total) * 100, 100)}%`;
  $("#likedCount").textContent = String(liked).padStart(2, "0");
  $("#tastedCount").textContent = String(tasted).padStart(2, "0");
  $("#remainingCount").textContent = String(remaining).padStart(2, "0");
}

function showRatingModal(fruit, direction) {
  state.pendingFruit = fruit;
  state.pendingDirection = direction;
  $("#modalFruitName").textContent = fruit.name.toLowerCase();
  ratingModal.classList.add("open");
  ratingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  setTimeout(() => $("[data-modal-rating]")?.focus(), 50);
}

function closeRatingModal({ preservePending = false } = {}) {
  ratingModal.classList.remove("open");
  ratingModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (!preservePending) state.pendingFruit = null;
}

function recordFruit(rating) {
  const fruit = state.pendingFruit;
  if (!fruit) return;
  const direction = state.pendingDirection;
  const existing = state.history.find((item) => item.name === fruit.name);
  if (existing) existing.rating = rating;
  else state.history.unshift({ ...fruit, rating });
  localStorage.setItem("fruta-match-history", JSON.stringify(state.history));
  closeRatingModal();
  finishCard(direction, true);
  showToast(`${fruit.name} registrada com nota ${rating}.`);
}

function finishCard(direction, recorded) {
  if (state.locked) return;
  state.locked = true;
  const distance = direction === "right" ? 650 : -650;
  card.style.transform = `translate3d(${distance}px, 0, 0) rotate(${direction === "right" ? 15 : -15}deg)`;
  card.style.opacity = "0";
  setTimeout(() => {
    if (state.index >= state.fruits.length - 1) {
      state.index = 0;
      state.fruits = getRandomizedFallback();
      showToast("Você explorou esta rodada. Embaralhamos novas frutas!");
    } else {
      state.index += 1;
    }
    renderFruit();
    if (recorded) updateStats();
  }, 300);
}

function skipFruit() {
  if (!state.fruits.length || state.locked) return;
  finishCard("left", false);
}

function tasteFruit() {
  if (!state.fruits.length || state.locked) return;
  showRatingModal(state.fruits[state.index], "right");
}

function openHistory() {
  renderHistory();
  historyDrawer.classList.add("open");
  historyDrawer.setAttribute("aria-hidden", "false");
}

function closeHistory() {
  historyDrawer.classList.remove("open");
  historyDrawer.setAttribute("aria-hidden", "true");
}

function renderHistory() {
  const list = $("#historyList");
  const summary = $("#drawerSummary");
  if (!state.history.length) {
    summary.textContent = "Você ainda não registrou uma fruta.";
    list.innerHTML = '<div class="empty-history">Arraste uma fruta para a direita e escolha uma nota para começar.</div>';
    return;
  }
  summary.textContent = `${state.history.length} fruta${state.history.length === 1 ? " registrada" : "s registradas"} no seu mapa.`;
  list.innerHTML = state.history.map((item) => `<div class="history-item"><span class="history-emoji" style="background:${item.color}">${item.emoji}</span><span><strong>${item.name}</strong><small>${item.rating === 1 ? "não gostei" : item.rating === 2 ? "foi ok" : "gostei!"}</small></span><span class="history-score">${"★".repeat(item.rating)}${"☆".repeat(3 - item.rating)}</span></div>`).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 3500);
}

function handlePointerDown(event) {
  if (state.locked) return;
  state.dragging = true;
  state.startX = event.clientX;
  state.currentX = event.clientX;
  card.setPointerCapture?.(event.pointerId);
  card.style.transition = "none";
}

function handlePointerMove(event) {
  if (!state.dragging) return;
  state.currentX = event.clientX;
  const delta = state.currentX - state.startX;
  card.style.transform = `translate3d(${delta}px, 0, 0) rotate(${delta / 24}deg)`;
}

function handlePointerUp() {
  if (!state.dragging) return;
  state.dragging = false;
  card.style.transition = "transform .45s cubic-bezier(.2,.8,.2,1), opacity .35s ease";
  const delta = state.currentX - state.startX;
  if (Math.abs(delta) > 110) {
    if (delta > 0) tasteFruit();
    else finishCard("left", false);
  } else {
    card.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
  }
}

$("#skipButton").addEventListener("click", skipFruit);
$("#tastedButton").addEventListener("click", tasteFruit);
$("#openHistory").addEventListener("click", openHistory);
$("#openHistoryBottom").addEventListener("click", openHistory);
$("[data-close-modal]").forEach((element) => element.addEventListener("click", () => closeRatingModal()));
$("[data-close-drawer]").forEach((element) => element.addEventListener("click", closeHistory));
$("[data-modal-rating]").forEach((button) => button.addEventListener("click", () => recordFruit(Number(button.dataset.modalRating))));
$(".rating-dot").forEach((button) => button.addEventListener("click", () => {
  $(".rating-dot.selected")?.classList.remove("selected");
  button.classList.add("selected");
  if (state.fruits[state.index]) showRatingModal(state.fruits[state.index], "right");
}));
$("#resetButton").addEventListener("click", () => {
  state.history = [];
  localStorage.removeItem("fruta-match-history");
  updateStats();
  renderHistory();
  showToast("Seu mapa foi limpo. Boa nova jornada!");
});

card.addEventListener("pointerdown", handlePointerDown, { passive: true });
card.addEventListener("pointermove", handlePointerMove, { passive: true });
card.addEventListener("pointerup", handlePointerUp, { passive: true });
card.addEventListener("pointercancel", handlePointerUp, { passive: true });
card.addEventListener("lostpointercapture", handlePointerUp, { passive: true });
card.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") skipFruit();
  if (event.key === "ArrowRight") tasteFruit();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeRatingModal();
    closeHistory();
  }
});

loadFruits();
