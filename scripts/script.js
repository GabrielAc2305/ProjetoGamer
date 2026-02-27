/* ════════════════════════════════════════════════════════════════
1️⃣ BANCO DE DADOS DOS JOGOS
════════════════════════════════════════════════════════════════ */
const dadosJogos = {
    'fragmentos-tempo': {
        titulo: 'Fragmentos do Tempo',
        genero: 'Drama Narrativo / Mistério / Ficção Científica',
        descricao: 'Em Fragmentos do tempo, uma pequena cidade costeira do Oregon, três adolescentes descobrem que estão conectadas por um segredo ancestral e por poderes que transcendem o tempo. Quando eventos misteriosos começam a assombrar a cidade, incluindo o desaparecimento de estudantes e fenômenos inexplicáveis, as três amigas devem unir suas habilidades únicas para desvendar uma conspiração que remonta à fundação da cidade.',
        lancamento: '28 de janeiro, 2026',
        plataformas: 'PC, PS5, Xbox Series',
        imagem: 'img/fragmentos-do-tempo.jpg',
    },
    'o-medo': {
        titulo: 'O MEDO',
        genero: 'Sobrevivência / Terror / Ação',
        descricao: 'Antes do mundo silenciar sob o peso da magia sombria, Clara era uma maratonista de elite. No início do surto, uma explosão mágica roubou sua audição, mas não sua vontade de correr. Em um mundo onde o som atrai horrores indescritíveis, o silêncio de Clara tornou-se sua maior arma. Ela aprendeu a "ouvir" através das batidas do próprio coração e das vibrações que o sol e a magia exercem sobre o ar.',
        lancamento: '31 de Outubro, 2025',
        plataformas: 'PC, PS5, Mobile',
        imagem: 'img/O medo .png',
    },
    'vale-das-luas': {
        titulo: 'Vale das Luas',
        genero: 'Simulador de Vida / Fazenda Mágica',
        descricao: 'Nem tudo é o que parece sob o luar de Vale das Luas. Além de cuidar da sua fazenda sustentável, você é o novo guardião do bosque sagrado. Domine a alquimia agrícola para criar colheitas encantadas, explore minas que mudam de forma a cada visita e ajude os espíritos da natureza a coexistirem com a tecnologia da cidade vizinha. Um simulador de vida onde o feitiço maior é a amizade.',
        lancamento: '20 de Junho, 2025',
        plataformas: 'Xbox, Nintendo Switch',
        imagem: 'img/vale das luas.png',
    }
};

/* ════════════════════════════════════════════════════════════════
2️⃣ INICIALIZAÇÃO DO SITE
════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    // ────────────────────────────────────────────────────────────
    // 🌗 SISTEMA DE TEMA (CLARO/ESCURO)
    // ────────────────────────────────────────────────────────────
    const alternarTema = document.getElementById('alternarTema');
    const html = document.documentElement;
    const temaSalvo = localStorage.getItem('tema') || 'escuro';
    html.setAttribute('data-theme', temaSalvo);

    alternarTema.addEventListener('click', () => {
        const temaAtual = html.getAttribute('data-theme');
        const novoTema = temaAtual === 'escuro' ? 'claro' : 'escuro';
        html.setAttribute('data-theme', novoTema);
        localStorage.setItem('tema', novoTema);
        alternarTema.style.transform = 'translateY(-50%) rotate(360deg)';
        setTimeout(() => {
            alternarTema.style.transform = 'translateY(-50%) rotate(0deg)';
        }, 300);
    });

    // ────────────────────────────────────────────────────────────
    // CRIA ÍCONES FLUTUANTES NO FUNDO
    // ────────────────────────────────────────────────────────────
    const containerFundo = document.getElementById('itensFundo');
    const icones = ['fa-controle-jogo', 'fa-headset', 'fa-rocket', 'fa-car-battery', 'fa-ghost', 'fa-dice-d20'];
    for (let i = 0; i < 15; i++) {
        const item = document.createElement('i');
        item.className = `fas ${icones[Math.floor(Math.random() * icones.length)]} item-fundo`;
        item.style.left = Math.random() * 100 + '%';
        item.style.animationDelay = Math.random() * 20 + 's';
        item.style.fontSize = (Math.random() * 3 + 2) + 'rem';
        containerFundo.appendChild(item);
    }

    // ────────────────────────────────────────────────────────────
    // MENU MOBILE
    // ────────────────────────────────────────────────────────────
    const alternarMobile = document.getElementById('alternarMobile');
    const linksNavegacao = document.getElementById('linksNavegacao');

    alternarMobile.addEventListener('click', () => {
        linksNavegacao.classList.toggle('ativo');
        const icone = alternarMobile.querySelector('i');
        icone.classList.toggle('fa-bars');
        icone.classList.toggle('fa-times');
    });

    linksNavegacao.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            linksNavegacao.classList.remove('ativo');
            alternarMobile.querySelector('i').classList.add('fa-bars');
            alternarMobile.querySelector('i').classList.remove('fa-times');
        });
    });

    // ────────────────────────────────────────────────────────────
    // EFEITOS DE HOVER NOS CARTÕES DOS JOGOS (SEM 3D)
    // ────────────────────────────────────────────────────────────
    document.querySelectorAll('.cartao-jogo').forEach(cartao => {
        const botaoPlay = cartao.querySelector('.botao-play');
        const iframe = cartao.querySelector('iframe');

        // Apenas clique para abrir modal (sem efeito 3D no mousemove)
        cartao.addEventListener('click', (e) => {
            if (!e.target.closest('.botao-play') && !e.target.closest('iframe')) {
                const jogoId = cartao.dataset.gameId;
                abrirModal(jogoId);
            }
        });

        // Play button para trailer do card
        if (botaoPlay && iframe) {
            botaoPlay.addEventListener('click', (e) => {
                e.stopPropagation();
                iframe.style.display = 'block';
                botaoPlay.style.display = 'none';
            });
        }

        // Resetar iframe ao sair do card
        cartao.addEventListener('mouseleave', () => {
            if (iframe) {
                iframe.style.display = 'none';
                botaoPlay.style.display = 'flex';
            }
        });
    });

    // ────────────────────────────────────────────────────────────
    // FECHAR MODAL
    // ────────────────────────────────────────────────────────────
    document.getElementById('botaoFecharModal').addEventListener('click', fecharModal);
    document.getElementById('modalJogo').addEventListener('click', (e) => {
        if (e.target.id === 'modalJogo') fecharModal();
    });

    // ────────────────────────────────────────────────────────────
    // TRAILER PRINCIPAL (ATUALIZADO)
    // ────────────────────────────────────────────────────────────
    const containerTrailer = document.getElementById('containerTrailer');
    const placeholderTrailer = document.getElementById('placeholderTrailer');
    placeholderTrailer.addEventListener('click', () => {
        containerTrailer.classList.add('ativo');
    });

    // ────────────────────────────────────────────────────────────
    // ANIMAÇÃO AO ROLAR
    // ────────────────────────────────────────────────────────────
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animar-scroll').forEach(elemento => observador.observe(elemento));

    // ────────────────────────────────────────────────────────────
    // FORMULÁRIO DE CONTATO - MENSAGEM DE SUCESSO
    // ────────────────────────────────────────────────────────────
    const formularioContato = document.getElementById('formularioContato');
    const mensagemSucesso = document.getElementById('mensagemSucesso');

    formularioContato.addEventListener('submit', (e) => {
        e.preventDefault();
        mensagemSucesso.classList.add('ativa');
        e.target.reset();
        setTimeout(() => {
            mensagemSucesso.classList.remove('ativa');
        }, 5000);
    });
});

/* ════════════════════════════════════════════════════════════════
3️⃣ FUNÇÃO: ABRIR MODAL
════════════════════════════════════════════════════════════════ */
function abrirModal(jogoId) {
    const jogo = dadosJogos[jogoId];
    if (!jogo) return;

    document.getElementById('tituloModal').textContent = jogo.titulo;
    document.getElementById('generoModal').textContent = jogo.genero;
    document.getElementById('descricaoModal').textContent = jogo.descricao;
    document.getElementById('lancamentoModal').textContent = jogo.lancamento;
    document.getElementById('plataformasModal').textContent = jogo.plataformas;

    const cabecalhoModal = document.getElementById('cabecalhoModal');
    if (jogo.imagem) {
        cabecalhoModal.style.backgroundImage = `url('${jogo.imagem}')`;
        cabecalhoModal.style.backgroundSize = 'cover';
        cabecalhoModal.style.backgroundPosition = 'center';
        cabecalhoModal.style.backgroundRepeat = 'no-repeat';
    } else {
        cabecalhoModal.style.background = jogo.gradiente;
        cabecalhoModal.style.backgroundImage = 'none';
    }

    document.getElementById('modalJogo').classList.add('ativa');
    document.body.style.overflow = 'hidden';
}

/* ════════════════════════════════════════════════════════════════
4️⃣ FUNÇÃO: FECHAR MODAL
════════════════════════════════════════════════════════════════ */
function fecharModal() {
    document.getElementById('modalJogo').classList.remove('ativa');
    document.body.style.overflow = '';
}
/* ════════════════════════════════════════════════════════════════
   📮 FUNÇÃO: BUSCA DE CEP VIA API (ViaCEP)
   ════════════════════════════════════════════════════════════════ */
function formatarCEP(cep) {
    return cep.replace(/\D/g, '')
              .replace(/(\d{5})(\d)/, '$1-$2')
              .replace(/(-\d{3})\d+?$/, '$1');
}

function buscarCEP(cep) {
    const cepLimpo = cep.replace(/\D/g, '');
    
    if (cepLimpo.length !== 8) {
        alert('CEP inválido. Digite 8 números.');
        return;
    }
    
    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                alert('CEP não encontrado. Verifique e tente novamente.');
                limparCamposEndereco();
                return;
            }
            
            // Preencher campos
            document.getElementById('endereco').value = `${data.logradouro}, ${data.bairro}`;
            document.getElementById('bairro').value = data.bairro;
            document.getElementById('cidade').value = `${data.localidade} - ${data.uf}`;
            document.getElementById('uf').value = data.uf;
            
            // Efeito visual de sucesso
            const campos = ['endereco', 'bairro', 'cidade', 'uf'];
            campos.forEach(id => {
                const campo = document.getElementById(id);
                campo.style.borderColor = 'var(--neon-verde)';
                setTimeout(() => {
                    campo.style.borderColor = '';
                }, 1500);
            });
        })
        .catch(error => {
            console.error('Erro ao buscar CEP:', error);
            alert('Erro ao consultar CEP. Tente novamente.');
            limparCamposEndereco();
        });
}

function limparCamposEndereco() {
    ['endereco', 'bairro', 'cidade', 'uf'].forEach(id => {
        document.getElementById(id).value = '';
    });
}

// Event listeners para o CEP
document.addEventListener('DOMContentLoaded', () => {
    // ... (código existente) ...
    
    // === INTEGRAÇÃO CEP ===
    const inputCep = document.getElementById('cep');
    
    if (inputCep) {
        // Formatação enquanto digita
        inputCep.addEventListener('input', (e) => {
            e.target.value = formatarCEP(e.target.value);
        });
        
        // Busca ao perder o foco (blur)
        inputCep.addEventListener('blur', (e) => {
            if (e.target.value.replace(/\D/g, '').length === 8) {
                buscarCEP(e.target.value);
            }
        });
        
        // Busca ao pressionar Enter
        inputCep.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target.value.replace(/\D/g, '').length === 8) {
                e.preventDefault();
                buscarCEP(e.target.value);
            }
        });
    }
});
