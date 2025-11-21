const produtos = [
  {
    nome: 'Cheese Burger',
    preco: 35.0,
    imagem: './img/hamb-1.png',
    descricao: 'Hambúrguer artesanal com queijo cheddar, alface e tomate.',
    categoria: 'Burgers',
    promocao: true,
  },
  {
    nome: 'Smash Burger',
    preco: 31.5,
    imagem: './img/hamb-3.png',
    descricao:
      'Duas carnes prensadas na chapa com queijo derretido e cebola.',
    categoria: 'Burgers',
    promocao: false,
  },
  {
    nome: 'Cheese Bacon',
    preco: 37.5,
    imagem: './img/hamb-4.png',
    descricao: 'Hambúrguer com queijo e muito bacon crocante.',
    categoria: 'Burgers',
    promocao: true,
  },
  {
    nome: 'Combo Família',
    preco: 99.9,
    imagem: './img/d532467f7a35ede9b88665cd584996b8.jpg',
    descricao:
      '2 x Cheese Burger Duplo + 4 batatas + 4 refrigerantes.',
    categoria: 'Combos',
    promocao: false,
  },
  {
    nome: 'Refrigerante Coca 350ml',
    preco: 8.5,
    imagem: './img/refri-1.png',
    descricao: 'Lata de refrigerante gelado.',
    categoria: 'Bebidas',
    promocao: false,
  },
  {
    nome: 'Refrigerante Guarána 350ml',
    preco: 8.5,
    imagem: './img/refri-2.png',
    descricao: 'Lata de refrigerante gelado.',
    categoria: 'Bebidas',
    promocao: false,
  },
];

const carrinho = [];
const statusEl = document.getElementById('status');
const countdownEl = document.getElementById('countdown');
const cardapioContainer = document.getElementById('cardapio-container');
const filtros = document.querySelectorAll('.filtros button');
const modal = document.getElementById('modal-carrinho');
const itensCarrinho = document.getElementById('itens-carrinho');
const totalSpan = document.getElementById('total');

const whatsappNumber = '5551999999999';

const horaAbertura = 18;
const horaFechamento = 24;

// Horário e contagem
function checarHorario() {
  const agora = new Date();
  const hora = agora.getHours();
  if (hora >= horaAbertura && hora < horaFechamento) {
    statusEl.textContent = '🟢 Aberto agora';
    statusEl.style.backgroundColor = 'green';
    statusEl.style.color = 'white';
    countdownEl.textContent = '';
  } else {
    statusEl.textContent = '🔴 Fechado';
    statusEl.style.backgroundColor = 'red';
    statusEl.style.color = 'white';
    const abertura = new Date();
    abertura.setHours(horaAbertura, 0, 0, 0);
    if (hora >= horaFechamento) abertura.setDate(abertura.getDate() + 1);
    const diff = abertura - agora;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    countdownEl.textContent = `Abrimos em ${h}h ${m}m`;
  }
}

// Geração de cardápio
function gerarCardapio(cat = 'Todos') {
  cardapioContainer.innerHTML = '';
  const lista = produtos.filter(
    (p) => cat === 'Todos' || p.categoria === cat
  );
  lista.forEach((produto, i) => {
    const div = document.createElement('div');
    div.classList.add('produto');
    if (produto.promocao)
      div.innerHTML += `<div class="promo">PROMO</div>`;
    div.innerHTML += `
      <img src="${produto.imagem}" alt="${produto.nome}" />
      <h4>${produto.nome}</h4>
      <p><small>${produto.descricao}</small></p>
      <h5>Categoria: ${produto.categoria}</h5>
      <p><strong>R$ ${produto.preco.toFixed(2)}</strong></p>
      <button onclick="adicionarCarrinho(${i})">Adicionar</button>
    `;
    cardapioContainer.appendChild(div);
  });
}

// Filtros
filtros.forEach((btn) =>
  btn.addEventListener('click', () => {
    filtros.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    gerarCardapio(btn.getAttribute('data-cat'));
  })
);

// Carrinho
function adicionarCarrinho(i) {
  carrinho.push(produtos[i]);
  atualizarCarrinho();
}

function atualizarCarrinho() {
  itensCarrinho.innerHTML = '';
  let total = 0;
  carrinho.forEach((item, idx) => {
    total += item.preco;
    const li = document.createElement('li');
    li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
    const rm = document.createElement('button');
    rm.textContent = 'Remover';
    rm.onclick = () => {
      carrinho.splice(idx, 1);
      atualizarCarrinho();
    };
    li.appendChild(rm);
    itensCarrinho.appendChild(li);
  });
  totalSpan.textContent = total.toFixed(2);
  document.getElementById(
    'ver-carrinho'
  ).textContent = `(${carrinho.length}) Itens no carrinho 🛒`;
}

document.getElementById('ver-carrinho').onclick = () =>
  modal.classList.remove('hidden');

function fecharCarrinho() {
  modal.classList.add('hidden');
}

document.getElementById('finalizar').onclick = () => {
  const endereco = document.getElementById('endereco').value;
  const pagamento = document.getElementById('pagamento').value;
  if (!endereco || !pagamento) alert('Preencha endereço e pagamento!');
  else {
    let msg = `🛒 *Pedido Red Burguer`;
    carrinho.forEach((i) => {
      msg += `• ${i.nome} - R$ ${i.preco.toFixed(2)}`;
    });
    msg += `🧾 Total: R$ ${totalSpan.textContent}`;
    msg += `📍 Local: ${endereco}💳 Pagamento: ${pagamento}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  }
};

// Carousel avaliações
let slideIndex = 0;
function mostrarSlides() {
  const slides = document.querySelectorAll('.slide');
  slides.forEach((s) => s.classList.remove('active'));
  slides[slideIndex].classList.add('active');
  slideIndex = (slideIndex + 1) % slides.length;
}
setInterval(mostrarSlides, 4000);

// Inicialização
checarHorario();
setInterval(checarHorario, 60000);
gerarCardapio();
mostrarSlides();
 