document.addEventListener('DOMContentLoaded', () => {

    // Dados de simulação
    let clientes = JSON.parse(localStorage.getItem('clientes')) || [];
    if (clientes.length === 0) {
        clientes = [
            {
                id: 1,
                nome: 'Usuário Teste',
                email: 'test@barberclub.com',
                telefone: '999999999',
                senha: '123456',
                isAdult: true,
                agendamentosFuturos: [
                    { id: 1, servico: 'Corte de Cabelo', profissional: 'Barbeiro A', data: '2025-08-25', hora: '10:00', corteRef: 'Nenhum', pagamento: 'online' }
                ],
                historicoCortes: [
                    { servico: 'Barba Tradicional', data: '2025-07-15' },
                    { servico: 'Corte de Cabelo', data: '2025-06-20' }
                ]
            }
        ];
        localStorage.setItem('clientes', JSON.stringify(clientes));
    }
    
    let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));

    const servicos = [
        { id: 1, nome: 'Corte de Cabelo', duracao: 30, preco: 50.00 },
        { id: 2, nome: 'Barba Tradicional', duracao: 45, preco: 40.00 },
        { id: 3, nome: 'Corte e Barba', duracao: 75, preco: 90.00 },
        { id: 4, nome: 'Design de Sobrancelha', duracao: 20, preco: 30.00 }
    ];

    const pacotes = [
        { id: 5, nome: 'Combo Completo', duracao: 90, preco: 120.00, servicos: ['Corte', 'Barba', 'Sobrancelha'] },
        { id: 6, nome: 'Dia do Noivo', duracao: 180, preco: 250.00, servicos: ['Corte', 'Barba', 'Tratamento de Pele'] }
    ];
    
    const promocoes = [
        { id: 1, nome: '1ª Visita', descricao: '15% de desconto no seu primeiro agendamento.', validade: '31/12/2025' },
        { id: 2, nome: 'Barba de Terça', descricao: '50% de desconto em qualquer serviço de barba.', validade: '31/12/2025' }
    ];

    const profissionais = [
        { id: 1, nome: 'Barbeiro A', foto: 'https://images.unsplash.com/photo-1549405232-a567634f59e9?fit=crop&w=400&q=80', bio: 'Especialista em cortes clássicos e barbas desenhadas.', especializacao: 'Cortes Clássicos, Barba' },
        { id: 2, nome: 'Barbeiro B', foto: 'https://images.unsplash.com/photo-1579483321683-1620c3260c6d?fit=crop&w=400&q=80', bio: 'Mestre em estilos modernos e fade. Mais de 10 anos de experiência.', especializacao: 'Fade, Cortes Modernos' },
        { id: 3, nome: 'Qualquer um', foto: 'https://images.unsplash.com/photo-1549405232-a567634f59e9?fit=crop&w=400&q=80', bio: 'Não importa quem, a qualidade é garantida.', especializacao: 'Todos os tipos de corte' }
    ];

    const cortes = [
        { id: 1, nome: 'Corte Clássico', imagem: 'https://images.unsplash.com/photo-1563636233480-1a7350711ee0?fit=crop&w=400&q=80' },
        { id: 2, nome: 'Corte Degradê', imagem: 'https://images.unsplash.com/photo-1621601004118-2045ccb6b801?fit=crop&w=400&q=80' },
        { id: 3, nome: 'Pompadour', imagem: 'https://images.unsplash.com/photo-1596706927376-5a7a6331?fit=crop&w=400&q=80' },
        { id: 4, nome: 'Undercut', imagem: 'https://images.unsplash.com/photo-1621601004118-2045ccb6b801?fit=crop&w=400&q=80' },
        { id: 5, nome: 'Buzz Cut', imagem: 'https://images.unsplash.com/photo-1621601004118-2045ccb6b801?fit=crop&w=400&q=80' },
    ];
    
    const horariosDisponiveis = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
    const horariosFuncionamento = {
        'Segunda': '09:00 - 18:00',
        'Terça': '09:00 - 18:00',
        'Quarta': '09:00 - 18:00',
        'Quinta': '09:00 - 18:00',
        'Sexta': '09:00 - 18:00',
        'Sábado': '09:00 - 14:00',
        'Domingo': 'Fechado'
    };


    // Elementos do DOM
    const authOverlay = document.getElementById('auth-overlay');
    const loginContainer = document.getElementById('login-container');
    const cadastroContainer = document.getElementById('cadastro-container');
    const linkCadastro = document.getElementById('link-cadastro');
    const linkLogin = document.getElementById('link-login');
    const loginForm = document.getElementById('login-form');
    const cadastroForm = document.getElementById('cadastro-form');

    const mainHeader = document.getElementById('main-header');
    const mainContent = document.getElementById('main-content');
    const logoutBtn = document.getElementById('logout-btn');
    const navButtons = document.querySelectorAll('nav .btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const servicosLista = document.getElementById('servicos-lista');
    const btnIniciarAgendamento = document.getElementById('btn-iniciar-agendamento');
    const barbeirosListaTab = document.getElementById('barbeiros-lista');
    const promocoesLista = document.getElementById('promocoes-lista');
    const horariosLista = document.getElementById('horarios-lista');
    const notificationPopup = document.getElementById('notification');

    const modalAgendamento = document.getElementById('modal-agendamento');
    const btnCloseModal = document.querySelector('.close-btn');
    const stepNavs = document.querySelectorAll('.step-nav');
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');
    const btnAvancarStep1 = document.getElementById('btn-avancar-step1');
    const btnVoltarStep2 = document.getElementById('btn-voltar-step2');
    const btnAvancarStep2 = document.getElementById('btn-avancar-step2');
    const btnVoltarStep3 = document.getElementById('btn-voltar-step3');
    const btnConfirmarAgendamento = document.getElementById('btn-confirmar-agendamento');
    const calendarioContainer = document.getElementById('calendario-container');
    const horariosContainer = document.getElementById('horarios-disponiveis');
    const profissionaisLista = document.getElementById('profissionais-lista');
    const galeriaReferencia = document.getElementById('galeria-referencia');
    const paymentOptions = document.querySelector('.payment-options');
    const paymentOnlineSim = document.getElementById('payment-online-sim');

    const resumoServico = document.getElementById('resumo-servico');
    const resumoProfissional = document.getElementById('resumo-profissional');
    const resumoData = document.getElementById('resumo-data');
    const resumoHora = document.getElementById('resumo-hora');
    const resumoPreco = document.getElementById('resumo-preco');
    const resumoCorteRef = document.getElementById('resumo-corte-ref');

    let servicoSelecionado = null;
    let dataSelecionada = null;
    let horarioSelecionado = null;
    let profissionalSelecionado = null;
    let corteReferencia = null;
    let clienteAtual = loggedInUser;
    let metodoPagamento = 'barbearia';

    // --- FUNÇÕES DE UTILIDADE ---

    function showNotification(message, type = 'success') {
        notificationPopup.textContent = message;
        notificationPopup.className = `notification-popup show ${type}`;
        setTimeout(() => {
            notificationPopup.classList.remove('show');
        }, 3000);
    }

    function changeStep(stepNumber) {
        document.querySelectorAll('.step-nav').forEach(nav => nav.classList.remove('active'));
        document.querySelector(`.step-nav[data-step='${stepNumber}']`).classList.add('active');
        document.querySelector('.step-number.active').classList.remove('active');
        document.querySelector(`.step-nav[data-step='${stepNumber}'] .step-number`).classList.add('active');

        document.getElementById('step-1').classList.remove('step-active');
        document.getElementById('step-2').classList.remove('step-active');
        document.getElementById('step-3').classList.remove('step-active');
        document.getElementById(`step-${stepNumber}`).classList.add('step-active');
    }

    // --- FUNÇÕES DE RENDERIZAÇÃO ---

    function renderizarServicos() {
        servicosLista.innerHTML = '';
        servicos.concat(pacotes).forEach(servico => {
            const card = document.createElement('div');
            card.classList.add('servico-card');
            card.dataset.id = servico.id;
            card.innerHTML = `
                <h3>${servico.nome}</h3>
                <p>Duração: ${servico.duracao} min</p>
                <p class="price">R$ ${servico.preco.toFixed(2)}</p>
            `;
            card.addEventListener('click', () => {
                document.querySelectorAll('.servico-card').forEach(s => s.classList.remove('selected'));
                card.classList.add('selected');
                servicoSelecionado = servico;
            });
            servicosLista.appendChild(card);
        });
    }

    function renderizarHorariosFuncionamento() {
        horariosLista.innerHTML = '';
        for (const dia in horariosFuncionamento) {
            const li = document.createElement('li');
            const horario = horariosFuncionamento[dia];
            li.innerHTML = `<strong>${dia}:</strong> ${horario}`;
            horariosLista.appendChild(li);
        }
    }

    function renderizarBarbeiros() {
        barbeirosListaTab.innerHTML = '';
        profissionais.forEach(barbeiro => {
            if (barbeiro.nome !== 'Qualquer um') {
                const card = document.createElement('div');
                card.classList.add('barbeiro-card');
                card.dataset.id = barbeiro.id;
                card.innerHTML = `
                    <img src="${barbeiro.foto}" alt="${barbeiro.nome}">
                    <h4>${barbeiro.nome}</h4>
                    <p>${barbeiro.especializacao}</p>
                `;
                barbeirosListaTab.appendChild(card);
            }
        });
    }
    
    function renderizarPromocoes() {
        promocoesLista.innerHTML = '';
        promocoes.forEach(promocao => {
            const card = document.createElement('div');
            card.classList.add('promocao-card');
            card.innerHTML = `
                <h3>${promocao.nome}</h3>
                <p>${promocao.descricao}</p>
                <p class="price">Válido até: ${promocao.validade}</p>
            `;
            promocoesLista.appendChild(card);
        });
    }

    function renderizarPerfil() {
        if (!clienteAtual) return;
        document.getElementById('cliente-nome').textContent = clienteAtual.nome;
        document.getElementById('cliente-email').textContent = clienteAtual.email;
        document.getElementById('cliente-telefone').textContent = clienteAtual.telefone;
        
        const agendamentosFuturos = document.getElementById('agendamentos-futuros');
        agendamentosFuturos.innerHTML = '';
        clienteAtual.agendamentosFuturos.forEach(agendamento => {
            const li = document.createElement('li');
            li.classList.add('perfil-item');
            li.innerHTML = `
                <div class="info">
                    <strong>${agendamento.servico}</strong>
                    <span>${agendamento.data} às ${agendamento.hora}</span>
                </div>
                <button class="btn btn-cancelar" data-id="${agendamento.id}">Cancelar</button>
            `;
            agendamentosFuturos.appendChild(li);
        });

        const historicoCortes = document.getElementById('historico-cortes');
        historicoCortes.innerHTML = '';
        clienteAtual.historicoCortes.forEach(corte => {
            const li = document.createElement('li');
            li.classList.add('perfil-item');
            li.innerHTML = `
                <div class="info">
                    <strong>${corte.servico}</strong>
                    <span>${corte.data}</span>
                </div>
            `;
            historicoCortes.appendChild(li);
        });
    }

    function renderizarCalendario() {
        const hoje = new Date();
        const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
        
        calendarioContainer.innerHTML = '';
        diasSemana.forEach(dia => {
            const header = document.createElement('div');
            header.classList.add('dia-header');
            header.textContent = dia;
            calendarioContainer.appendChild(header);
        });

        for (let i = 0; i < 30; i++) {
            const dia = new Date();
            dia.setDate(hoje.getDate() + i);
            const diaElement = document.createElement('div');
            diaElement.classList.add('dia');
            diaElement.textContent = dia.getDate();
            diaElement.dataset.date = dia.toISOString().split('T')[0];
            
            if (dia.getDay() === 0) {
                diaElement.classList.add('inativo');
            } else {
                diaElement.addEventListener('click', () => {
                    document.querySelectorAll('#calendario-container .dia').forEach(d => d.classList.remove('selected'));
                    diaElement.classList.add('selected');
                    dataSelecionada = diaElement.dataset.date;
                    renderizarHorarios();
                });
            }
            calendarioContainer.appendChild(diaElement);
        }
    }

    function renderizarHorarios() {
        horariosContainer.innerHTML = '<h4>Horários Disponíveis</h4>';
        horariosDisponiveis.forEach(hora => {
            const horarioElement = document.createElement('span');
            horarioElement.classList.add('horario');
            horarioElement.textContent = hora;
            horarioElement.addEventListener('click', () => {
                document.querySelectorAll('.horario').forEach(h => h.classList.remove('selected'));
                horarioElement.classList.add('selected');
                horarioSelecionado = hora;
            });
            horariosContainer.appendChild(horarioElement);
        });
    }
    
    function renderizarProfissionaisAgendamento() {
        profissionaisLista.innerHTML = '';
        profissionais.forEach(profissional => {
            const card = document.createElement('div');
            card.classList.add('profissional-card');
            card.dataset.id = profissional.id;
            card.textContent = profissional.nome;
            card.addEventListener('click', () => {
                document.querySelectorAll('.profissional-card').forEach(p => p.classList.remove('selected'));
                card.classList.add('selected');
                profissionalSelecionado = profissional;
            });
            profissionaisLista.appendChild(card);
        });
    }

    function renderizarGaleriaReferencia() {
        galeriaReferencia.innerHTML = '';
        cortes.forEach(corte => {
            const card = document.createElement('div');
            card.classList.add('corte-card');
            card.dataset.id = corte.id;
            card.innerHTML = `<img src="${corte.imagem}" alt="${corte.nome}">`;
            card.addEventListener('click', () => {
                document.querySelectorAll('#galeria-referencia .corte-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                corteReferencia = corte;
            });
            galeriaReferencia.appendChild(card);
        });
    }


    // --- LÓGICA DE AUTENTICAÇÃO ---

    function checkAuth() {
        if (loggedInUser) {
            authOverlay.classList.remove('show');
            mainHeader.style.display = 'flex';
            mainContent.style.display = 'block';
            renderizarServicos();
            renderizarHorariosFuncionamento();
            renderizarPromocoes();
            renderizarPerfil();
        } else {
            authOverlay.classList.add('show');
            mainHeader.style.display = 'none';
            mainContent.style.display = 'none';
        }
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const senha = document.getElementById('login-senha').value;
        
        const user = clientes.find(c => c.email === email && c.senha === senha);

        if (user) {
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            clienteAtual = user;
            checkAuth();
            showNotification('Login realizado com sucesso!', 'success');
        } else {
            showNotification('E-mail ou senha incorretos.', 'error');
        }
    });

    cadastroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('cadastro-nome').value;
        const email = document.getElementById('cadastro-email').value;
        const telefone = document.getElementById('cadastro-telefone').value;
        const senha = document.getElementById('cadastro-senha').value;
        const isAdult = document.getElementById('tipo-cliente').checked;
        
        if (clientes.some(c => c.email === email)) {
            showNotification('Este e-mail já está em uso.', 'error');
            return;
        }

        const novoCliente = {
            id: Date.now(),
            nome,
            email,
            telefone,
            senha,
            isAdult,
            agendamentosFuturos: [],
            historicoCortes: []
        };
        clientes.push(novoCliente);
        localStorage.setItem('clientes', JSON.stringify(clientes));
        localStorage.setItem('loggedInUser', JSON.stringify(novoCliente));
        clienteAtual = novoCliente;
        checkAuth();
        showNotification('Conta criada com sucesso! Você já está logado.', 'success');
    });

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');
        clienteAtual = null;
        checkAuth();
        showNotification('Você saiu da sua conta.', 'success');
    });

    linkCadastro.addEventListener('click', (e) => {
        e.preventDefault();
        loginContainer.classList.remove('active');
        cadastroContainer.classList.add('active');
    });

    linkLogin.addEventListener('click', (e) => {
        e.preventDefault();
        cadastroContainer.classList.remove('active');
        loginContainer.classList.add('active');
    });


    // --- LÓGICA DO SITE PRINCIPAL ---

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            tabContents.forEach(tab => tab.classList.remove('active'));
            document.getElementById(button.dataset.tab).classList.add('active');
            if (button.dataset.tab === 'perfil-tab') {
                renderizarPerfil();
            } else if (button.dataset.tab === 'home-tab') {
                renderizarServicos();
                renderizarHorariosFuncionamento();
            } else if (button.dataset.tab === 'barbeiros-tab') {
                // A aba Barbeiros foi removida para unificação
                // O código abaixo é apenas para fins de demonstração
                // de como o conteúdo seria renderizado se a aba existisse
                // renderizarBarbeiros();
            } else if (button.dataset.tab === 'promocoes-tab') {
                renderizarPromocoes();
            }
        });
    });

    btnIniciarAgendamento.addEventListener('click', () => {
        if (!servicoSelecionado) {
            showNotification('Por favor, selecione um serviço primeiro.', 'error');
            return;
        }
        renderizarProfissionaisAgendamento();
        renderizarGaleriaReferencia();
        changeStep(1);
        modalAgendamento.classList.add('show');
    });

    btnAvancarStep1.addEventListener('click', () => {
        if (!profissionalSelecionado) {
            showNotification('Selecione um profissional para continuar.', 'error');
            return;
        }
        renderizarCalendario();
        changeStep(2);
    });

    btnVoltarStep2.addEventListener('click', () => {
        changeStep(1);
    });

    btnAvancarStep2.addEventListener('click', () => {
        if (!dataSelecionada || !horarioSelecionado) {
            showNotification('Selecione uma data e um horário.', 'error');
            return;
        }
        resumoServico.textContent = servicoSelecionado.nome;
        resumoProfissional.textContent = profissionalSelecionado.nome;
        resumoData.textContent = dataSelecionada;
        resumoHora.textContent = horarioSelecionado;
        resumoPreco.textContent = `R$ ${servicoSelecionado.preco.toFixed(2)}`;
        
        if (corteReferencia) {
            resumoCorteRef.innerHTML = `
                <p><strong>Corte de Referência:</strong> ${corteReferencia.nome}</p>
                <img src="${corteReferencia.imagem}" alt="${corteReferencia.nome}" style="width: 100px; height: auto; border-radius: 5px; margin-top: 10px;">
            `;
        } else {
            resumoCorteRef.innerHTML = '';
        }
        
        changeStep(3);
    });

    btnVoltarStep3.addEventListener('click', () => {
        changeStep(2);
    });

    // Lógica do pagamento
    paymentOptions.addEventListener('change', (e) => {
        metodoPagamento = e.target.value;
        if (metodoPagamento === 'online') {
            paymentOnlineSim.style.display = 'flex';
        } else {
            paymentOnlineSim.style.display = 'none';
        }
    });

    btnConfirmarAgendamento.addEventListener('click', () => {
        const novoAgendamento = {
            id: Date.now(),
            servico: servicoSelecionado.nome,
            profissional: profissionalSelecionado.nome,
            data: dataSelecionada,
            hora: horarioSelecionado,
            corteRef: corteReferencia ? corteReferencia.nome : 'Nenhum',
            pagamento: metodoPagamento
        };
        clienteAtual.agendamentosFuturos.push(novoAgendamento);
        localStorage.setItem('loggedInUser', JSON.stringify(clienteAtual));
        
        modalAgendamento.classList.remove('show');
        showNotification('Agendamento confirmado com sucesso!', 'success');
        
        servicoSelecionado = null;
        dataSelecionada = null;
        horarioSelecionado = null;
        profissionalSelecionado = null;
        corteReferencia = null;
        document.querySelectorAll('.servico-card').forEach(s => s.classList.remove('selected'));
    });

    btnCloseModal.addEventListener('click', () => {
        modalAgendamento.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
        }
    });

    document.getElementById('perfil-tab').addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-cancelar')) {
            const id = parseInt(e.target.dataset.id);
            const agendamentoIndex = clienteAtual.agendamentosFuturos.findIndex(a => a.id === id);
            if (agendamentoIndex > -1) {
                clienteAtual.agendamentosFuturos.splice(agendamentoIndex, 1);
                localStorage.setItem('loggedInUser', JSON.stringify(clienteAtual));
                showNotification('Agendamento cancelado com sucesso.', 'success');
                renderizarPerfil();
            }
        }
    });

    checkAuth();
});