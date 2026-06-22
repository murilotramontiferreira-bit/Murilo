// Efeito scrolled
window.addEventListener('scroll', function() {
    const header1 = document.querySelector('.main-header');
    const header2 = document.querySelector('.main-header2');

    const scroll = window.scrollY;


    const triggerColor = 55; 
    const triggerMain  = 120;


    if (scroll >= triggerColor) {
        header2.classList.add('color-change');
    } else {
        header2.classList.remove('color-change');
    }


    if (scroll >= triggerMain) {
        header1.classList.add('scrolled');
        header2.classList.add('scrolled');
    } else {
        header1.classList.remove('scrolled');
        header2.classList.remove('scrolled');
    }
});



// =========================
// CARROSSEL PRINCIPAL
// =========================

new Swiper(".bannerSwiper", {

    slidesPerView: 1,

    loop: true,

    speed: 800,

    autoplay: {
        delay: 10000,
        disableOnInteraction: false,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    }

});


// =========================
// CARROSSEL DE CATEGORIAS
// =========================

const gamesSwiper = new Swiper(".gamesSwiper", {

    slidesPerView: 1,

    speed: 700,

    autoplay: {
        delay: 10000,
        disableOnInteraction: false
    }

});


// =========================
// ABAS
// =========================

const tabs = document.querySelectorAll(".games-tab");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(t => t.classList.remove("active"));

        tab.classList.add("active");

        gamesSwiper.slideTo(Number(tab.dataset.slide));

    });

});


// =========================
// ATUALIZA ABA ATIVA
// =========================

gamesSwiper.on("slideChange", () => {

    tabs.forEach(t => t.classList.remove("active"));

    tabs[gamesSwiper.realIndex].classList.add("active");

});


new Swiper(".bannerSwiper", {

    slidesPerView: 1,

    loop: true,

    speed: 800,

    autoplay: {
        delay: 10000,
        disableOnInteraction: false,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    }

});












document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. INICIALIZAÇÃO DO SWIPER DE CATEGORIAS (CORRIGE AS SETAS PARADAS)
    // ==========================================================================
const swiper = new Swiper('.ordem_filter-swiper-container', {
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: false,
    autoHeight: true, /* ISSO AQUI reajusta a altura do carrossel quando os itens empilharem */
    
    navigation: {
        nextEl: '.ordem_filter-swiper-next',
        prevEl: '.ordem_filter-swiper-prev',
    },
    
    pagination: {
        el: '.ordem_filter-swiper-pagination',
        clickable: true,
    },
});

    // ==========================================================================
    // 2. SISTEMA INTEGRADO DE FILTRO (CATEGORIA + BARRA DE PESQUISA)
    // ==========================================================================
    const filtroCards = document.querySelectorAll(".ordem_filter-card");
    const jogoCards = document.querySelectorAll(".ordem_filter-jogo-card");
    const barraPesquisa = document.getElementById("ordem_filter-input-busca");
    
    // Contadores HTML da sua interface
    const jogosVisiveisTxt = document.getElementById("jogos-visiveis");
    const jogosTotaisTxt = document.getElementById("jogos-totais");

    let categoriaAtiva = "todos";
    let textoPesquisa = "";

    // Atualiza os números de contagem de jogos na tela
    function atualizarContadores(visiveis, totais) {
        if (jogosVisiveisTxt) jogosVisiveisTxt.textContent = visiveis;
        if (jogosTotaisTxt) jogosTotaisTxt.textContent = totais;
    }

    // Função central que aplica os dois filtros de uma vez só
    function aplicarFiltros() {
        let countVisiveis = 0;
        let countTotais = jogoCards.length;

        jogoCards.forEach(jogo => {
            const nomeJogo = jogo.getAttribute("data-nome") ? jogo.getAttribute("data-nome").toLowerCase() : "";
            const generosJogo = jogo.getAttribute("data-genero") ? jogo.getAttribute("data-genero").toLowerCase() : "";

            // Verifica se o jogo atende aos critérios escolhidos
            const bateCategoria = (categoriaAtiva === "todos" || generosJogo.includes(categoriaAtiva));
            const bateTexto = nomeJogo.includes(textoPesquisa);

            if (bateCategoria && bateTexto) {
                jogo.classList.remove("ordem_filter-hidden");
                countVisiveis++;
            } else {
                jogo.classList.add("ordem_filter-hidden");
            }
        });

        atualizarContadores(countVisiveis, countTotais);
    }

    // Evento de clique nos cards do carrossel superior
    filtroCards.forEach(card => {
        card.addEventListener("click", () => {
            // Se já estava selecionado, limpa o filtro de categoria
            if (card.classList.contains("ordem_filter-active")) {
                card.classList.remove("ordem_filter-active");
                categoriaAtiva = "todos";
            } else {
                // Caso contrário, ativa apenas este card
                filtroCards.forEach(c => c.classList.remove("ordem_filter-active"));
                card.classList.add("ordem_filter-active");
                
                // Lê o atributo data-categoria (ex: "terror", "esporte")
                categoriaAtiva = card.getAttribute("data-categoria") ? card.getAttribute("data-categoria").trim().toLowerCase() : "todos";
            }
            aplicarFiltros();
        });
    });

    // Evento de digitação na Barra de Pesquisa (atualiza a cada letra)
    if (barraPesquisa) {
        barraPesquisa.addEventListener("input", (e) => {
            textoPesquisa = e.target.value.trim().toLowerCase();
            aplicarFiltros();
        });
    }

    // Executa uma vez no início para calcular os contadores iniciais
    aplicarFiltros();
});

















document.addEventListener("DOMContentLoaded", function () {
    const btnMais = document.getElementById('btn-mostrar-mais');
    const btnMenos = document.getElementById('btn-mostrar-menos');
    const txtVisiveis = document.getElementById('jogos-visiveis');
    const txtTotais = document.getElementById('jogos-totais');
    const grid = document.getElementById('ordem_filter-grid-jogos');
    
    if (!grid) return;

    let estadoAtual = 3; // Começa exibindo 3 fileiras

    function ajustarGrade(linhasAlvo) {
        // Seleciona todos os cards de jogos
        const cards = Array.from(grid.querySelectorAll('.ordem_filter-jogo-card'));
        
        // 1. Remove a nossa trava de linhas para checar o que o SEU FILTRO está fazendo por baixo
        cards.forEach(card => card.classList.remove('oculto-por-limite'));

        // 2. Filtra apenas os cards que o seu sistema de filtros quer que fiquem visíveis
        const cardsPermitidosPeloFiltro = cards.filter(card => {
            return window.getComputedStyle(card).display !== 'none';
        });

        const totalFiltrados = cardsPermitidosPeloFiltro.length;
        if (txtTotais) txtTotais.textContent = totalFiltrados;

        // Se o seu filtro não encontrar nenhum jogo
        if (totalFiltrados === 0) {
            if (txtVisiveis) txtVisiveis.textContent = 0;
            btnMais.style.display = 'none';
            btnMenos.style.display = 'none';
            return;
        }

        // Se a ordem for mostrar TODOS os jogos do filtro
        if (linhasAlvo === Infinity) {
            if (txtVisiveis) txtVisiveis.textContent = totalFiltrados;
            btnMais.style.display = 'none';
            btnMenos.style.display = 'inline-block';
            return;
        }

        // 3. Agrupa os cards do filtro em fileiras reais calculando a posição do topo (offsetTop)
        const fileiras = [];
        let topoAtual = -1;
        let indiceFileira = -1;

        cardsPermitidosPeloFiltro.forEach(card => {
            const topo = card.offsetTop;
            if (topo !== topoAtual) {
                topoAtual = topo;
                indiceFileira++;
                fileiras[indiceFileira] = [];
            }
            fileiras[indiceFileira].push(card);
        });

        // 4. Esconde as fileiras que passarem do limite alvo (Ex: passadas de 3 fileiras)
        let contagemVisiveis = 0;
        fileiras.forEach((cardsDaFileira, index) => {
            if (index >= linhasAlvo) {
                cardsDaFileira.forEach(card => card.classList.add('oculto-por-limite'));
            } else {
                contagemVisiveis += cardsDaFileira.length;
            }
        });

        if (txtVisiveis) txtVisiveis.textContent = contagemVisiveis;

        // 5. Controle dinâmico dos botões baseado no número real de fileiras do filtro
        if (fileiras.length > linhasAlvo) {
            btnMais.style.display = 'inline-block';
            btnMenos.style.display = 'none';
        } else {
            btnMais.style.display = 'none';
            // Se voltou para as 3 fileiras e o total de linhas existentes for maior que 3, mostra o botão menos
            if (linhasAlvo === 3 && fileiras.length > 3) {
                btnMenos.style.display = 'none';
            } else if (linhasAlvo === 3) {
                btnMenos.style.display = 'none';
            }
        }
    }

    // Ação do Botão Mostrar Mais
    btnMais.addEventListener('click', function() {
        estadoAtual = Infinity;
        ajustarGrade(Infinity);
    });

    // Ação do Botão Mostrar Menos (CORRIGIDO: Volta estritamente para 3 fileiras)
    btnMenos.addEventListener('click', function() {
        estadoAtual = 3; 
        ajustarGrade(3);
        if (grid) grid.scrollIntoView({ behavior: 'smooth' });
    });

    // Inicialização do Layout
    ajustarGrade(3);

    // Reajusta se o usuário mudar o tamanho da janela (responsivo)
    window.addEventListener('resize', function() {
        ajustarGrade(estadoAtual);
    });

    // 6. SINCRONIZADOR COM SEU FILTRO: 
    // Monitora se o seu script de filtro adicionou classes ou mudou o display dos cards
    const observer = new MutationObserver(function() {
        observer.disconnect(); // Pausa o monitor para evitar loops ao aplicar nossa classe
        ajustarGrade(estadoAtual); // Recalcula tudo respeitando o seu filtro
        observarCards(); // Reativa o monitor
    });

    function observarCards() {
        grid.querySelectorAll('.ordem_filter-jogo-card').forEach(card => {
            observer.observe(card, { attributes: true, attributeFilter: ['class', 'style'] });
        });
    }
    
    observarCards();
});





//login
document.addEventListener("DOMContentLoaded", function () {
  // 1. Elementos de Controle do Modal
  const modalOverlay = document.getElementById("login-ini-modal-overlay");
  const btnFechar = document.getElementById("login-ini-btn-fechar");
  
  // Identifica o botão de "Entrar" do seu site
  const btnAbrir = document.getElementById("abrir-login-site");

  // 2. Elementos das Imagens de Perfil
  const inputFoto = document.getElementById("login-ini-input-foto");
  const previewFoto = document.getElementById("login-ini-preview-foto"); // Foto dentro do modal
  const iconeTopo = document.getElementById("login-ini-icone-topo");     // Ícone fora do modal (no topo)

  // --- FUNÇÕES DE ABRIR E FECHAR ---

  // Função para abrir o Modal ao clicar em "Entrar" ou "Perfil"
  if (btnAbrir) {
    btnAbrir.addEventListener("click", function (e) {
      e.preventDefault(); // Impede o link '#' de recarregar a página
      modalOverlay.style.display = "flex";
    });
  }

  // Função para fechar o Modal ao clicar no botão (X)
  if (btnFechar) {
    btnFechar.addEventListener("click", function () {
      modalOverlay.style.display = "none";
    });
  }

  // Fecha o modal se o usuário clicar no fundo borrado (fora da caixa de login)
  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) {
        modalOverlay.style.display = "none";
      }
    });
  }

  // --- LÓGICA DE PREVIEW DAS IMAGENS ---

  // Gerencia a troca de foto nos dois locais simultaneamente
  if (inputFoto) {
    inputFoto.addEventListener("change", function () {
      const arquivo = this.files[0];
      
      if (arquivo) {
        // Validação estrita para aceitar apenas formatos PNG, JPG ou JPEG
        const tiposPermitidos = ["image/jpeg", "image/png", "image/jpg"];
        if (!tiposPermitidos.includes(arquivo.type)) {
          alert("Por favor, selecione apenas imagens JPG ou PNG.");
          this.value = ""; // Limpa a seleção incorreta
          return;
        }

        // Lê o arquivo do computador do usuário e gera uma URL temporária
        const leitor = new FileReader();
        leitor.onload = function (e) {
          // Atualiza a foto de dentro do modal
          if (previewFoto) {
            previewFoto.src = e.target.result;
          }
          
          // Atualiza a foto do topo do site automaticamente
          if (iconeTopo) {
            iconeTopo.src = e.target.result;
          }
        };
        leitor.readAsDataURL(arquivo);
      }
    });
  }

  // --- ENVIO DO FORMULÁRIO E MUDANÇA DE TEXTO ---
  
  const formulario = document.getElementById("login-ini-formulario");
  if (formulario) {
    formulario.addEventListener("submit", function(e) {
      e.preventDefault(); // Impede o refresh/recarregamento da página inteira ao enviar
      
      // MÁGICA AQUI: Altera o texto do seu botão de "Entrar" para "Perfil"
      if (btnAbrir) {
        btnAbrir.textContent = "Perfil";
      }
      
      alert("Pronto! Login efetuado e perfil atualizado.");
      modalOverlay.style.display = "none";
    });
  }
});


//anuncio
document.addEventListener("DOMContentLoaded", function () {
    var cardAnuncio = document.getElementById("anun-container-card");
    var btnFechar = document.getElementById("anun-btn-fechar-card");

    // Esconde o container do anúncio quando o botão 'X' é clicado
    btnFechar.addEventListener("click", function () {
        if (cardAnuncio) {
            cardAnuncio.style.display = "none";
        }
    });
});


// ==========================================================================
    // 2. SISTEMA INTEGRADO DE FILTRO (CATEGORIA + BARRA DE PESQUISA + ORDEM ALFABÉTICA)
    // ==========================================================================
    const gridJogos = document.getElementById("ordem_filter-grid-jogos");
    
    // --- FUNÇÃO PARA ORDENAR OS JOGOS EM ORDEM ALFABÉTICA ---
    if (gridJogos) {
        // Captura todos os cards de jogos atuais dentro do grid
        const cardsParaOrdenar = Array.from(gridJogos.querySelectorAll(".ordem_filter-jogo-card"));
        
        // Ordena os cards comparando o atributo 'data-nome'
        cardsParaOrdenar.sort((a, b) => {
            const nomeA = a.getAttribute("data-nome") ? a.getAttribute("data-nome").toLowerCase() : "";
            const nomeB = b.getAttribute("data-nome") ? b.getAttribute("data-nome").toLowerCase() : "";
            return nomeA.localeCompare(nomeB);
        });
        
        // Remove os cards desordenados e reinsere na ordem correta dentro do HTML
        cardsParaOrdenar.forEach(card => gridJogos.appendChild(card));
    }
    // --------------------------------------------------------

    // Agora re-declaramos a NodeList atualizada e ordenada para os filtros funcionarem perfeitamente
    const filtroCards = document.querySelectorAll(".ordem_filter-card");
    const jogoCards = document.querySelectorAll(".ordem_filter-jogo-card"); 
    const barraPesquisa = document.getElementById("ordem_filter-input-busca");
   
    // Contadores HTML da sua interface
    const jogosVisiveisTxt = document.getElementById("jogos-visiveis");
    const jogosTotaisTxt = document.getElementById("jogos-totais");

    let categoriaAtiva = "todos";
    let textoPesquisa = "";

    // [O restante da sua função aplicarFiltros() e os EventListeners continuam exatamente iguais...]

    document.addEventListener('DOMContentLoaded', () => {
    // --- MAPEAMENTO DOS ELEMENTOS COM SEGURANÇA ---
    const formulario = document.getElementById('login-ini-formulario');
    const inputFoto = document.getElementById('login-ini-input-foto');
    const previewFoto = document.getElementById('login-ini-preview-foto');
    const inputUsername = document.getElementById('login-ini-username');
    const inputNascimento = document.getElementById('login-ini-nascimento');
    const inputEmail = document.getElementById('login-ini-email');
    const inputSenha = document.getElementById('login-ini-senha');
    const inputBusca = document.getElementById('ordem_filter-input-busca');

    // Imagem padrão (SVG do seu HTML) caso o usuário não tenha foto salva
    const fotoPadrao = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23888'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";

    // --- 1. CARREGAR DADOS SALVOS (Roda ao atualizar o site) ---
    const carregarDadosSalvos = () => {
        try {
            // Restaurar dados do formulário de login
            const usuarioSalvo = localStorage.getItem('usuario_logado');
            if (usuarioSalvo) {
                const dados = JSON.parse(usuarioSalvo);
                
                if (inputUsername) inputUsername.value = dados.username || '';
                if (inputNascimento) inputNascimento.value = dados.nascimento || '';
                if (inputEmail) inputEmail.value = dados.email || '';
                if (inputSenha) inputSenha.value = dados.senha || '';
                if (previewFoto) previewFoto.src = dados.foto || fotoPadrao;
            }

            // Restaurar dados da barra de busca
            const buscaSalva = localStorage.getItem('termo_busca');
            if (buscaSalva && inputBusca) {
                inputBusca.value = buscaSalva;
            }
        } catch (error) {
            console.error("Erro ao carregar dados do localStorage:", error);
        }
    };

    // --- 2. PERSISTIR BARRA DE BUSCA (Em tempo real) ---
    if (inputBusca) {
        inputBusca.addEventListener('input', (e) => {
            localStorage.setItem('termo_busca', e.target.value);
        });
    }


    let fotoBase64 = '';
    if (inputFoto && previewFoto) {
        inputFoto.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    fotoBase64 = event.target.result;
                    previewFoto.src = fotoBase64;
                };
                reader.readAsDataURL(file);
            }
        });
    }


    if (formulario) {
        formulario.addEventListener('submit', (e) => {
            e.preventDefault();


            const fotoParaSalvar = fotoBase64 || (previewFoto ? previewFoto.src : fotoPadrao);

            const dadosUsuario = {
                username: inputUsername ? inputUsername.value : '',
                nascimento: inputNascimento ? inputNascimento.value : '',
                email: inputEmail ? inputEmail.value : '',
                senha: inputSenha ? inputSenha.value : '',
                foto: fotoParaSalvar
            };

            try {
                localStorage.setItem('usuario_logado', JSON.stringify(dadosUsuario));
                alert('Informações de login gravadas com sucesso!');
            } catch (error) {
                console.error("Erro ao salvar dados no localStorage:", error);
                alert("Falha ao salvar. O arquivo de imagem pode ser grande demais para o navegador.");
            }
        });
    }

    carregarDadosSalvos();
});




