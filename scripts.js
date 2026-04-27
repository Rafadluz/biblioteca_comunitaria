const livrosEncontrados = [
  { id: 1, titulo: "Livro do Aleatorio", autor: "Aleatorio",
    imagem: "imagens/livro1.jpeg", disponivel: true },
  { id: 2, titulo: "A Grande Biografia do fulaninho", autor: "fulaninho", 
    imagem: "imagens/livro2.jpeg", disponivel: false },
  { id: 3, titulo: "Ciclano a pessoa", autor: "Um autor ai", 
    imagem: "imagens/livro3.jpeg", disponivel: true },
  { id: 4, titulo: "Livro. Acabou a criatividade", autor: "Não sei mais nomes", 
    imagem: "imagens/livro4.jpeg", disponivel: true }
];

function exibirLivros(livros) {
  const resultados = document.getElementById("resultadosBusca");

  livros.forEach(livro => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = livro.imagem;

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.textContent = "Autor: " + livro.autor;

    const status = document.createElement("p");
    status.textContent = livro.disponivel ? "Disponível" : "Indisponível";
    status.classList.add(livro.disponivel ? "disponivel" : "indisponivel");

    const botao = document.createElement("button");
    botao.textContent = "Reservar";
    botao.disabled = !livro.disponivel;

    botao.addEventListener("click", () => {
      botao.textContent = "Reservado!";
      botao.disabled = true;
      console.log("Livro reservado:", livro.titulo);
    });

    card.append(img, titulo, autor, status, botao);
    resultados.appendChild(card);
  });
}

exibirLivros(livrosEncontrados);
