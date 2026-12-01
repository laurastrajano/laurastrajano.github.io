
const botaoCopiar = document.getElementById("copiar");
const aviso = document.getElementById("aviso");
const email = "lauratrajano@gmail.com";
const links = document.querySelectorAll(".topo nav a");
const secoes = document.querySelectorAll(".conteudo .secao");

botaoCopiar.addEventListener("click", function () {
  if (!navigator.clipboard) {
    aviso.textContent = "Não consegui copiar, selecione o e-mail e copie.";
    return;
  }
  navigator.clipboard.writeText(email).then(function () {
    aviso.textContent = "E-mail copiado!";
    setTimeout(function () {
      aviso.textContent = "";
    }, 2500);
  }).catch(function () {
    aviso.textContent = "Não consegui copiar, selecione o e-mail e copie.";
  });
});

function marcarAtivo(id) {
  links.forEach(function (link) {
    if (link.getAttribute("href") === "#" + id) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(function (itens) {
    itens.forEach(function (item) {
      if (item.isIntersecting) {
        marcarAtivo(item.target.id);
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  secoes.forEach(function (secao) {
    observador.observe(secao);
  });
}