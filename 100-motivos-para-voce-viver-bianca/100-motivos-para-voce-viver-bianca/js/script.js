// APELIDOS: para adicionar outro, copie uma linha e troque o nome e o peso.
// Peso = chance de aparecer. Quanto menor, mais raro.
const nicknames = [
  { name: "Hello Kitty", weight: 4 },
  { name: "Ivy",         weight: 4 },
  { name: "Bia",         weight: 4 },
  { name: "Bibia",       weight: 4 },
  { name: "Diniz",       weight: 4 },
  { name: "Yas",         weight: 4 },
  { name: "Cachinhos",   weight: 1 }, // o mais raro
];
let currentDay = Math.max(...Object.keys(messages).map(Number)); // abre na última mensagem

const $ = (id) => document.getElementById(id);
const themeFolder = () => document.body.classList.contains("dark") ? "escuro" : "claro";
const icon = (name) => `<img src="assets/icones/${themeFolder()}/${name}.png" alt="">`;
const audio = $("dayAudio");
let toastTimer;

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Reação e comentários de cada dia, salvos neste aparelho.
let feedback = {};
try { feedback = JSON.parse(localStorage.getItem("biancaFeedback")) || {}; } catch {}
// Junta os comentários do messages.js aos que foram escritos neste aparelho.
let commentKey = null; // preenchido quando os comentários são de um post do Mural
function dayFeedback(day = commentKey ?? currentDay) {
  const data = feedback[day] || (feedback[day] = { reaction: "", comments: [] });
  if (data.seeded !== 2) {
    const seed = messages[day]?.comments || [];
    const known = new Set(seed.map(c => c.text));
    const own = data.comments
      .map(c => typeof c === "string" ? { who: "Bia", text: c } : c)
      .filter(c => !c.fig && !c.text.split("\n").every(line => known.has(line.trim())));
    data.comments = [...seed.map(c => ({ ...c })), ...own];
    data.seeded = 2;
  }
  return data;
}
function saveFeedback() {
  try { localStorage.setItem("biancaFeedback", JSON.stringify(feedback)); } catch {}
}

// Com 2 ou mais comentários, o botão alterna entre eles a cada 10 a 15 segundos.
let rotationTimer;
function startCommentRotation() {
  clearTimeout(rotationTimer);
  const { comments } = dayFeedback();
  let index = comments.length - 1; // começa pelo mais recente
  const show = () => {
    $("commentButton").textContent = comments[index]?.text.replace(/\n/g, " ") || "comentar...";
    if (comments.length < 2) return;
    rotationTimer = setTimeout(() => {
      index = (index + 1) % comments.length;
      show();
    }, 10000 + Math.random() * 5000);
  };
  show();
}

function renderFeedback() {
  const { reaction, comments } = dayFeedback();
  const button = $("reactionButton");
  if (reaction) button.textContent = reaction;
  else button.innerHTML = icon("reaction");
  button.classList.toggle("reacted", Boolean(reaction));
  button.setAttribute("aria-label", reaction ? `Sua reação: ${reaction}. Trocar` : "Reagir à mensagem");
  startCommentRotation();
  $("commentsList").innerHTML = comments.length ? "" : '<p class="empty-comments">Ainda não tem comentários. Seja a primeira a comentar! 💜</p>';
  comments.forEach((comment, index) => $("commentsList").append(commentRow(comments, comment, index)));
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function commentRow(comments, comment, index) {
  const row = element("div", "comment-entry");
  let avatar;
  if (comment.who === "Bia") {
    avatar = element("img", "comment-avatar");
    avatar.src = "assets/fotos/bianca.png";
    avatar.alt = "";
  } else {
    avatar = element("span", "comment-avatar", comment.who[0]);
  }
  const main = element("div", "comment-main");
  const body = element("div", "comment-text", comment.fig ? "" : comment.text);
  if (comment.fig) {
    // Tenta a imagem salva na pasta; se não existir, usa o link original.
    const image = element("img", "comment-fig");
    const sources = [comment.fig, comment.link].filter(Boolean);
    image.alt = "Figurinha";
    image.referrerPolicy = "no-referrer";
    image.onerror = () => sources.length ? image.src = sources.shift() : body.replaceChildren("🖼️ figurinha indisponível");
    image.src = sources.shift();
    body.append(image);
  }
  const remove = element("button", "delete-comment", "Excluir");
  remove.type = "button";
  remove.addEventListener("click", (event) => {
    event.stopPropagation();
    // O primeiro toque pede confirmação; o segundo exclui.
    if (!remove.classList.contains("confirm")) {
      remove.classList.add("confirm");
      remove.textContent = "Confirmar?";
      setTimeout(() => { remove.classList.remove("confirm"); remove.textContent = "Excluir"; }, 3000);
      return;
    }
    comments.splice(index, 1);
    saveFeedback();
    renderFeedback();
  });
  main.append(element("strong", "", comment.who), body, remove);
  const like = element("button", "like-comment", comment.liked ? "♥" : "♡");
  like.type = "button";
  like.setAttribute("aria-label", "Curtir comentário");
  like.setAttribute("aria-pressed", String(Boolean(comment.liked)));
  like.addEventListener("click", (event) => {
    event.stopPropagation();
    comment.liked = !comment.liked;
    like.textContent = comment.liked ? "♥" : "♡";
    like.setAttribute("aria-pressed", String(comment.liked));
    saveFeedback();
  });
  row.append(avatar, main, like);
  return row;
}

// Parágrafos que começam com "Extra" ou "Aviso" ficam fechados até ela tocar.
function messageHtml(paragraphs) {
  let html = "", open = false;
  paragraphs.forEach(p => {
    const match = p.match(/^(Extra:|Aviso:|Dia \d+\/100 extra)\s*/i);
    if (match) {
      if (open) html += "</details>";
      const label = /aviso/i.test(match[1]) ? "Aviso" : "Extra";
      html += `<details class="more"><summary>${label} · <span></span></summary>`;
      open = true;
      p = p.slice(match[0].length);
    }
    if (p) html += `<p>${p}</p>`;
  });
  return html + (open ? "</details>" : "");
}

function renderDay() {
  const data = messages[currentDay];
  $("dayHeading").textContent = `Dia ${currentDay}`;
  $("dayCount").textContent = `Dia ${currentDay}/100`;
  audio.pause();
  audio.currentTime = 0;
  $("playButton").innerHTML = icon('play');
  $("playButton").setAttribute("aria-label", "Tocar música");
  $("trackTitle").textContent = data.title;
  $("trackArtist").textContent = data.artist;
  audio.src = data.audio || "";
  $("messageContent").innerHTML = `<h3>${data.heading}</h3>${messageHtml(data.paragraphs)}`;
  $("reactionPicker").hidden = true;
  renderFeedback();
  const state = dayFeedback();
  $("saveButton").classList.toggle("saved", Boolean(state.saved));
  $("saveButton").innerHTML = icon(state.saved ? 'saved' : 'bookmark');
  if ($("inbox").hidden) { state.read = true; saveFeedback(); }
  $("messageContent").scrollTop = 0;
}

function changeDay(amount) {
  const target = currentDay + amount;
  if (target < 1) {
    showToast("Esse é o primeiro dia 💜");
    return;
  }
  if (target > 100 || !messages[target]) {
    const wrap = $("dayHeadingWrap");
    wrap.classList.remove("shake");
    void wrap.offsetWidth;
    wrap.classList.add("shake");
    showToast("Esse dia ainda não foi liberado. Volte depois! 💜");
    return;
  }
  currentDay = target;
  renderDay();
}

$("prevDay").addEventListener("click", () => changeDay(-1));
$("nextDay").addEventListener("click", () => changeDay(1));

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  $("themeToggle").setAttribute("aria-checked", String(dark));
  document.querySelector('meta[name="theme-color"]').content = dark ? "#25143e" : "#fbe4ef";
  document.querySelectorAll("img").forEach(img => {
    ["src", "data-inactive", "data-active"].forEach(attr => {
      const path = img.getAttribute(attr);
      if (path) img.setAttribute(attr, path.replace(/assets\/icones\/(claro|escuro)\//, `assets/icones/${themeFolder()}/`));
    });
  });
}
$("themeToggle").addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  try { localStorage.setItem("biancaTheme", dark ? "escuro" : "claro"); } catch {}
});
try { applyTheme(localStorage.getItem("biancaTheme") === "escuro"); } catch {}

$("playButton").addEventListener("click", async () => {
  if (!audio.src || audio.src === window.location.href) {
    showToast("Adicione o arquivo de música deste dia no script.js.");
    return;
  }
  if (audio.paused) {
    try { await audio.play(); $("playButton").innerHTML = icon('pause'); }
    catch { showToast("Não foi possível tocar essa música."); }
  } else {
    audio.pause();
    $("playButton").innerHTML = icon('play');
  }
});
audio.addEventListener("ended", () => $("playButton").innerHTML = icon('play'));

$("expandButton").addEventListener("click", () => {
  const expanded = $("messageCard").classList.toggle("expanded");
  $("expandButton").setAttribute("aria-label", expanded ? "Recolher mensagem" : "Expandir mensagem");
});

$("reactionButton").addEventListener("click", () => {
  $("reactionPicker").hidden = !$("reactionPicker").hidden;
});
$("reactionPicker").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-emoji]");
  if (!button) return;
  dayFeedback().reaction = button.dataset.emoji;
  saveFeedback();
  renderFeedback();
  $("reactionPicker").hidden = true;
});

$("saveButton").addEventListener("click", () => {
  const button = $("saveButton");
  const saved = button.classList.toggle("saved");
  button.innerHTML = saved ? icon('saved') : icon('bookmark');
  dayFeedback().saved = saved;
  saveFeedback();
  showToast(saved ? "Mensagem salva! 💜" : "Mensagem removida dos salvos.");
});

$("commentButton").addEventListener("click", () => {
  $("commentModal").hidden = false;
});
$("closeComments").addEventListener("click", () => closeComments());
$("commentModal").addEventListener("click", (event) => {
  if (event.target === $("commentModal")) closeComments();
});
$("commentForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("commentInput");
  const value = input.value.trim();
  if (!value) return;
  dayFeedback().comments.push({ who: "Bia", text: value });
  saveFeedback();
  renderFeedback();
  input.value = "";
  $("commentsList").scrollTop = $("commentsList").scrollHeight;
});

// Sorteia um apelido ao abrir o site, sem repetir o da última vez.
function pickNickname() {
  let last = "";
  try { last = localStorage.getItem("biancaNickname") || ""; } catch {}
  const others = nicknames.filter(n => n.name !== last);
  const options = others.length ? others : nicknames;
  let draw = Math.random() * options.reduce((sum, n) => sum + n.weight, 0);
  const chosen = options.find(n => (draw -= n.weight) < 0) || options[0];
  $("nickname").textContent = chosen.name;
  try { localStorage.setItem("biancaNickname", chosen.name); } catch {}
}
pickNickname();

// Aba Mensagens
const filters = [
  ["all", "Todas", () => true],
  ["saved", "⭐ Salvas", (s) => s.saved],
  ["unread", "Não lidas", (s) => !s.read],
  ["commented", "💬 Comentadas", (s) => s.comments.length],
  ["reacted", "💜 Reagidas", (s) => s.reaction],
  ["extra", "Com extra ou aviso", (s, m) => m.paragraphs.some(p => /^(Extra:|Aviso:|Dia \d+\/100 extra)/i.test(p))],
];
let activeFilter = "all";
let listScroll = 0;
const plain = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function renderInbox() {
  const query = plain($("search").value.trim());
  const sort = $("sort").value;
  const test = filters.find(f => f[0] === activeFilter)[2];
  const size = (day) => messages[day].paragraphs.join(" ").length;
  const days = Object.keys(messages).map(Number)
    .filter(day => test(dayFeedback(day), messages[day]))
    .filter(day => !query || (/^\d+$/.test(query) ? day === Number(query) : plain(messages[day].paragraphs.join(" ")).includes(query)))
    .sort((a, b) => ({ new: b - a, old: a - b, long: size(b) - size(a), short: size(a) - size(b) })[sort]);

  $("filters").replaceChildren(...filters.map(([id, label]) => {
    const chip = element("button", "chip", label);
    chip.type = "button";
    chip.setAttribute("aria-pressed", String(id === activeFilter));
    chip.addEventListener("click", () => { activeFilter = id; renderInbox(); });
    return chip;
  }));

  $("inboxList").replaceChildren(...days.map(day => {
    const state = dayFeedback(day);
    const card = element("div", state.read ? "preview" : "preview unread");
    const open = element("button", "preview-open");
    open.type = "button";
    const meta = [state.reaction, state.comments.length ? `💬 ${state.comments.length}` : "", state.read ? "" : "Nova para você"].filter(Boolean).join("  ");
    open.append(element("strong", "", `Dia ${day}`), element("span", "preview-text", messages[day].paragraphs[0]), element("small", "", meta));
    open.addEventListener("click", () => openDay(day));
    const star = element("button", "preview-save");
    star.type = "button";
    star.innerHTML = icon(state.saved ? "saved" : "bookmark");
    star.setAttribute("aria-label", state.saved ? `Remover dia ${day} das salvas` : `Salvar dia ${day}`);
    star.addEventListener("click", () => {
      state.saved = !state.saved;
      saveFeedback();
      if (day === currentDay) {
        $("saveButton").classList.toggle("saved", state.saved);
        $("saveButton").innerHTML = icon(state.saved ? "saved" : "bookmark");
      }
      renderInbox();
    });
    card.append(open, star);
    return card;
  }));
  if (!days.length) $("inboxList").append(element("p", "empty-comments", activeFilter === "saved" ? "Toque no marcador de uma mensagem para guardar aqui. 💜" : "Nenhuma mensagem encontrada."));
}

function renderMural() {
  $("muralList").replaceChildren(...muralPosts.map(post => {
    const key = `mural-${post.id}`;
    const state = dayFeedback(key);
    const card = element("article", "post");
    const head = element("div", "post-head");
    const avatar = element("img", "comment-avatar");
    avatar.src = "assets/fotos/bianca.png";
    avatar.alt = "";
    const who = element("div");
    who.append(element("strong", "", "Bia"), element("small", "", post.date));
    head.append(avatar, who);
    const photo = element("img", "post-photo");
    photo.src = post.photo;
    photo.alt = post.caption;
    const actions = element("div", "post-actions");
    const like = element("button", "post-like");
    like.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C6.5 16.8 2.8 13.400 2.800 9.200A5 5 0 0 1 12 6.500a5 5 0 0 1 9.200 2.700c0 4.200-3.700 7.600-9.200 11.300z"/></svg>';
    like.type = "button";
    like.setAttribute("aria-label", "Curtir");
    like.setAttribute("aria-pressed", String(Boolean(state.liked)));
    const toggle = (value) => {
      state.liked = value;
      saveFeedback();
      like.setAttribute("aria-pressed", String(value));
    };
    like.addEventListener("click", () => toggle(!state.liked));
    photo.addEventListener("dblclick", () => toggle(true)); // dois toques na foto curtem
    const openComments = () => {
      commentKey = key;
      renderFeedback();
      $("commentModal").hidden = false;
    };
    actions.append(like);
    const caption = element("p", "post-caption", post.caption);
    const total = state.comments.length;
    const all = element("button", "post-all", total === 1 ? "Ver 1 comentário" : `Ver os ${total} comentários`);
    all.type = "button";
    all.addEventListener("click", openComments);
    const add = element("button", "post-add", "Adicione um comentário...");
    add.type = "button";
    add.addEventListener("click", openComments);
    all.hidden = !total;
    card.append(head, photo, actions, caption, all, add);
    return card;
  }));
}

function closeComments() {
  $("commentModal").hidden = true;
  if (commentKey === null) return;
  commentKey = null;
  renderFeedback();
  renderMural();
}

function renderProfile() {
  const born = new Date(`${perfil.nascimento}T00:00`);
  const today = new Date(new Date().toDateString());
  const next = new Date(today.getFullYear(), born.getMonth(), born.getDate());
  if (next < today) next.setFullYear(next.getFullYear() + 1);
  const age = next.getFullYear() - born.getFullYear() - (next > today ? 1 : 0);
  const days = Math.round((next - today) / 86400000);
  const image = (src, alt, className) => {
    const node = element("img", className);
    node.src = src;
    node.alt = alt;
    return node;
  };

  const banner = element("div", "banner");
  if (perfil.banner) banner.append(image(perfil.banner, "", "banner-image"));
  else banner.innerHTML = '<i class="cloud one"></i><i class="cloud two"></i><svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path class="hill-back" d="M0 45C60 0 110 20 170 30S260 70 320 35S380 30 400 45V100H0Z"/><path class="hill-front" d="M0 62C40 20 80 30 120 75S200 55 250 62S320 15 400 68V100H0Z"/></svg>';

  const head = element("div", "profile-head");
  head.append(
    image(perfil.foto, `Foto da ${perfil.nome}`, "profile-photo"),
    element("h2", "", perfil.nome),
    element("p", "profile-user", `@${perfil.usuario}`),
    element("p", "profile-birth", `🎂 ${String(born.getDate()).padStart(2, "0")}/${String(born.getMonth() + 1).padStart(2, "0")}  ·  ${age} anos`),
    element("small", "", days ? `faltam ${days} dias pro aniversário` : "hoje é o dia dela! 🎉"),
  );
  const highlights = element("div", "highlights");
  perfil.destaques.forEach(text => highlights.append(element("span", "", text)));
  head.append(highlights);

  const story = element("div", "story");
  perfil.blocos.forEach(block => {
    const part = element("div", `part part-${block.tipo}`);
    if (block.titulo) part.append(element("h3", "", block.titulo));
    if (block.tipo === "texto") part.append(element("p", "", block.texto));
    if (block.tipo === "foto") part.append(image(block.src, block.legenda, ""), element("span", "", block.legenda));
    if (block.tipo === "galeria") {
      const grid = element("div", "gallery");
      block.itens.forEach(photo => {
        const figure = element("figure");
        figure.append(image(photo.src, photo.legenda, ""), element("figcaption", "", photo.legenda));
        grid.append(figure);
      });
      part.append(grid);
    }
    if (block.tipo === "lista") {
      const list = element("ul", block.coluna ? "column" : "");
      block.itens.forEach(item => list.append(element("li", "", item)));
      part.append(list);
    }
    if (block.tipo === "pessoas") {
      const row = element("div", "people");
      block.itens.forEach(person => {
        const item = element("div");
        item.append(person.foto ? image(person.foto, person.nome, "person") : element("span", "person", person.nome[0]), element("small", "", person.nome));
        row.append(item);
      });
      part.append(row);
    }
    story.append(part);
  });
  $("profile").replaceChildren(banner, head, story);
}

function showView(view) {
  const list = view === "list";
  $("inbox").hidden = !list;
  document.body.classList.toggle("view-list", list);
  $("mural").hidden = view !== "mural";
  $("profile").hidden = view !== "bia";
  document.body.classList.toggle("view-bia", view === "bia");
  if (view === "bia") renderProfile();
  document.body.classList.toggle("view-mural", view === "mural");
  if (view === "mural") renderMural();
  if (view !== "day") {
    audio.pause();
    $("playButton").innerHTML = icon("play");
    if (list) renderInbox();
  }
}

function setNav(page) {
  document.querySelectorAll(".nav-item").forEach(nav => {
    const active = nav.dataset.page === page;
    nav.classList.toggle("active", active);
    const image = nav.querySelector(".nav-icon");
    if (image) image.src = active ? image.dataset.active : image.dataset.inactive;
  });
}

function openDay(day) {
  listScroll = window.scrollY;
  currentDay = day;
  showView("day");
  renderDay();
  $("backButton").hidden = false;
  window.scrollTo(0, 0);
}

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    const page = item.dataset.page;
    if (!["Início", "Bia", "Mensagens", "Mural"].includes(page)) {
      showToast(`${page}: vamos montar essa tela depois!`);
      return;
    }
    setNav(page);
    $("backButton").hidden = true;
    showView({ "Bia": "bia", "Mensagens": "list", "Mural": "mural" }[page] || "day");
    if (page === "Início") { currentDay = Math.max(...Object.keys(messages).map(Number)); renderDay(); }
    window.scrollTo(0, 0);
  });
});
$("backButton").addEventListener("click", () => {
  $("backButton").hidden = true;
  showView("list");
  window.scrollTo(0, listScroll);
});
$("search").addEventListener("input", renderInbox);
$("sort").addEventListener("change", renderInbox);
$("surprise").addEventListener("click", () => {
  const days = Object.keys(messages).map(Number);
  openDay(days[Math.floor(Math.random() * days.length)]);
});

renderDay();

// Mantém a janela de comentários acima do teclado do celular.
if (window.visualViewport) {
  const fitModal = () => {
    const view = window.visualViewport;
    $("commentModal").style.top = `${view.offsetTop}px`;
    $("commentModal").style.height = `${view.height}px`;
  };
  visualViewport.addEventListener("resize", fitModal);
  visualViewport.addEventListener("scroll", fitModal);
  fitModal();
}

$("quickEmojis").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) $("commentInput").value += button.textContent;
});
