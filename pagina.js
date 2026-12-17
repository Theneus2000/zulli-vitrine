const raiz = document.documentElement;
const botaoTema = document.querySelector(".tema");
const corDaBarra = document.querySelector('meta[name="theme-color"]');

function noite() {
  return raiz.dataset.theme === "dark";
}

function mostrarTema() {
  botaoTema.textContent = noite() ? "Ver de dia" : "Ver à noite";
  corDaBarra.content = noite() ? "#15110e" : "#f6f0e8";
}

botaoTema.hidden = false;
mostrarTema();
botaoTema.addEventListener("click", () => {
  if (noite()) delete raiz.dataset.theme;
  else raiz.dataset.theme = "dark";
  mostrarTema();
  try {
    localStorage.setItem("zulli-vitrine.tema", noite() ? "noite" : "dia");
  } catch (erro) {
    console.warn("Não foi possível guardar o tema:", erro);
  }
});

const janela = document.querySelector(".ampliada");
const imagem = janela.querySelector("img");

document.addEventListener("click", (evento) => {
  const link = evento.target.closest("a[data-ampliar]");
  if (!link || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
  evento.preventDefault();
  const visivel = [...link.querySelectorAll("img")].find((i) => i.offsetParent !== null);
  const temNoite = link.querySelector(".so-noite");
  imagem.src = `imagens/${link.dataset.ampliar}-${noite() && temNoite ? "noite" : "dia"}.webp`;
  imagem.alt = visivel.alt;
  janela.querySelector("p").textContent = link.dataset.titulo;
  janela.showModal();
});
janela.querySelector("button").addEventListener("click", () => janela.close());
janela.addEventListener("click", (evento) => {
  if (evento.target === janela) janela.close();
});
