document.addEventListener('DOMContentLoaded', () => {
    // Dados de simulação
    let servicos = [
        { id: 1, nome: 'Corte de Cabelo', duracao: 30, preco: 50.00 },
        { id: 2, nome: 'Barba Tradicional', duracao: 45, preco: 40.00 },
        { id: 3, nome: 'Design de Sobrancelha', duracao: 20, preco: 30.00 },
    ];

    const clientes = [
        { id: 1, nome: 'João da Silva', telefone: '(11) 98765-4321', email: 'joao@email.com', totalCortes: 5, dataCriacao: '15/01/2025', historico: [{ servico: 'Corte', data: '10/08/2025' }, { servico: 'Barba', data: '05/07/2025' }] },
        { id: 2, nome: 'Maria Souza', telefone: '(21) 99876-5432', email: 'maria@email.com', totalCortes: 2, dataCriacao: '20/06/2025', historico: [{ servico: 'Corte', data: '02/08/2025' }] },
        { id: 3, nome: 'Pedro Santos', telefone: '(11) 99999-8888', email: 'pedro@email.com', totalCortes: 1, dataCriacao: '01/08/2025', historico: [{ servico: 'Corte', data: '01/08/2025' }] },
        { id: 4, nome: 'Ana Costa', telefone: '(21) 97777-6666', email: 'ana@email.com', totalCortes: 3, dataCriacao: '10/05/2025', historico: [{ servico: 'Corte', data: '10/05/2025' }, { servico: 'Barba', data: '20/06/2025' }, { servico: 'Corte', data: '05/07/2025' }] }
    ];
    
    let agendamentosHoje = [
        { id: 101, clienteId: 1, servico: 'Corte', valor: 50.00, horario: '10:00', observacao: 'Corte social com fade.', pagamento: { status: 'pago', tipo: 'pix' } },
        { id: 102, clienteId: 2, servico: 'Barba', valor: 40.00, horario: '11:00', observacao: 'Manter bigode.', pagamento: { status: 'a-pagar', tipo: 'dinheiro' } },
        { id: 103, clienteId: 3, servico: 'Corte', valor: 50.00, horario: '14:30', observacao: 'Corte degradê.', pagamento: { status: 'pago', tipo: 'cartao' } },
    ];

    let agendamentosSemana = [
        { id: 201, clienteId: 2, dia: 'Segunda, 12 de Agosto', servico: 'Corte', valor: 50.00, horario: '09:30', observacao: 'Corte tradicional.', pagamento: { status: 'pago', tipo: 'cartao' } },
        { id: 202, clienteId: 1, dia: 'Terça, 13 de Agosto', servico: 'Barba', valor: 40.00, horario: '15:00', observacao: 'Aparar barba e bigode.', pagamento: { status: 'a-pagar', tipo: 'dinheiro' } },
        { id: 203, clienteId: 2, dia: 'Quarta, 14 de Agosto', servico: 'Corte', valor: 50.00, horario: '10:00', observacao: '', pagamento: { status: 'pago', tipo: 'pix' } },
        { id: 204, clienteId: 1, dia: 'Quinta, 15 de Agosto', servico: 'Barba', valor: 40.00, horario: '16:00', observacao: 'Fazer o desenho da barba.', pagamento: { status: 'a-pagar', tipo: 'dinheiro' } },
    ];

    const agendamentosMes = [
        { id: 301, clienteId: 2, dia: '02/08', servico: 'Corte', valor: 50.00, horario: '09:30', observacao: 'Corte e barba completa', pagamento: { status: 'pago', tipo: 'cartao' } },
        { id: 302, clienteId: 3, dia: '05/08', servico: 'Corte e Barba', valor: 90.00, horario: '11:00', observacao: '', pagamento: { status: 'a-pagar', tipo: 'dinheiro' } },
        { id: 303, clienteId: 1, dia: '10/08', servico: 'Corte', valor: 50.00, horario: '10:00', observacao: 'Corte social', pagamento: { status: 'pago', tipo: 'pix' } },
        { id: 304, clienteId: 4, dia: '13/08', servico: 'Design Sobrancelha', valor: 30.00, horario: '15:00', observacao: '', pagamento: { status: 'pago', tipo: 'cartao' } },
        { id: 305, clienteId: 1, dia: '18/08', servico: 'Barba', valor: 40.00, horario: '17:00', observacao: 'Aparar barba', pagamento: { status: 'a-pagar', tipo: 'dinheiro' } },
    ];

    let horariosTrabalho = {
        'Segunda': { inicio: '09:00', fim: '18:00', ativo: true },
        'Terça': { inicio: '09:00', fim: '18:00', ativo: true },
        'Quarta': { inicio: '09:00', fim: '18:00', ativo: true },
        'Quinta': { inicio: '09:00', fim: '18:00', ativo: true },
        'Sexta': { inicio: '09:00', fim: '18:00', ativo: true },
        'Sábado': { inicio: '09:00', fim: '18:00', ativo: true },
        'Domingo': { inicio: '', fim: '', ativo: false },
    };

    const receitaSemanalData = {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
        datasets: [{
            label: 'Receita',
            data: [750, 900, 600, 1100, 1250, 1500],
            backgroundColor: 'rgba(0, 224, 255, 0.2)',
            borderColor: '#00e0ff',
            borderWidth: 2,
            tension: 0.4,
            fill: true
        }]
    };
    
    const atividadesRecentes = [
        { type: 'agendamento', cliente: 'João da Silva', servico: 'Corte', hora: '14:30' },
        { type: 'cancelamento', cliente: 'Maria Souza', servico: 'Barba', hora: '10:00' },
        { type: 'novo_cliente', cliente: 'Pedro Santos', hora: '09:15' },
        { type: 'agendamento', cliente: 'Ana Costa', servico: 'Corte', hora: '08:00' },
    ];
    
    const agendamentosData = {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
        datasets: [{
            label: 'Agendamentos',
            data: [12, 19, 3, 5, 2, 3],
            backgroundColor: 'rgba(0, 224, 255, 0.6)',
            borderColor: '#00e0ff',
            borderWidth: 1
        }]
    };
    
    // Elementos do DOM
    const menuItems = document.querySelectorAll('.menu-item');
    const tabContents = document.querySelectorAll('.tab-content');
    const pageTitle = document.getElementById('page-title');
    const agendaControls = document.querySelector('.agenda-controls');
    const agendaLista = document.getElementById('agenda-lista');
    const modalAgendamento = document.getElementById('modal-agendamento');
    const modalCliente = document.getElementById('modal-cliente');
    const closeBtns = document.querySelectorAll('.close-btn');
    const servicosLista = document.querySelector('.servicos-lista');
    const modalAddServico = document.getElementById('modal-add-servico');
    const btnAddServico = document.getElementById('btn-add-servico');
    const formAddServico = document.getElementById('form-add-servico');
    const clientesLista = document.querySelector('.clientes-lista');
    const horariosGrid = document.querySelector('.horarios-grid');
    const modalHorarios = document.getElementById('modal-horarios');
    const formHorarios = document.getElementById('form-horarios');
    const notification = document.getElementById('notification');
    const modalConfirmacao = document.getElementById('modal-confirmacao');
    const btnSimConfirmacao = document.getElementById('btn-sim');
    const btnNaoConfirmacao = document.getElementById('btn-nao');

    // Funções de Pop-up e Confirmação
    function showNotification(message, type = 'success') {
        notification.textContent = message;
        notification.className = `notification-popup show ${type}`;
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    let confirmacaoCallback;
    function showConfirmation(message, onConfirm) {
        document.getElementById('modal-confirmacao-mensagem').textContent = message;
        modalConfirmacao.classList.add('show');
        confirmacaoCallback = onConfirm;
    }

    btnSimConfirmacao.addEventListener('click', () => {
        if (confirmacaoCallback) {
            confirmacaoCallback(true);
        }
        modalConfirmacao.classList.remove('show');
    });

    btnNaoConfirmacao.addEventListener('click', () => {
        if (confirmacaoCallback) {
            confirmacaoCallback(false);
        }
        modalConfirmacao.classList.remove('show');
    });
    
    // Gerenciamento de Abas
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetItem = e.target.closest('.menu-item');
            if (!targetItem) return;
            const tab = targetItem.dataset.tab;
            menuItems.forEach(i => i.classList.remove('active'));
            tabContents.forEach(t => t.classList.remove('active'));
            targetItem.classList.add('active');
            document.getElementById(tab).classList.add('active');
            pageTitle.textContent = targetItem.textContent.trim();
        });
    });

    // Gráficos
    new Chart(document.getElementById('receitaChart'), {
        type: 'line',
        data: receitaSemanalData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, title: { display: true, text: 'Receita (R$)' } }
            }
        }
    });
    
    new Chart(document.getElementById('agendamentosChart'), {
        type: 'bar',
        data: agendamentosData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, title: { display: true, text: 'Nº de Agendamentos' } }
            }
        }
    });

    // Gestão da Agenda
    let agendamentosAtuais = agendamentosHoje;
    
    function renderizarAgenda(view = 'day') {
        agendaLista.innerHTML = '';
        let agendamentos;
        let titulo;

        if (view === 'week') { agendamentos = agendamentosSemana; titulo = 'Agendamentos da Semana'; } 
        else if (view === 'month') { agendamentos = agendamentosMes; titulo = 'Agendamentos do Mês'; } 
        else { agendamentos = agendamentosHoje; titulo = 'Agendamentos para Hoje'; }
        
        agendamentosAtuais = agendamentos;
        document.querySelector('.dia-agenda h3').textContent = titulo;

        agendamentos.forEach(agenda => {
            const clienteInfo = clientes.find(c => c.id === agenda.clienteId);
            const li = document.createElement('li');
            li.classList.add('agenda-item');
            li.dataset.agendamentoId = agenda.id;

            let paymentStatusClass = '';
            let paymentMethodText = '';
            if (agenda.pagamento.tipo === 'dinheiro') { paymentStatusClass = 'status-dinheiro'; paymentMethodText = 'Dinheiro'; } 
            else { paymentStatusClass = 'status-online'; paymentMethodText = agenda.pagamento.tipo.toUpperCase(); }

            li.innerHTML = `
                <div class="agenda-item-info">
                    <h4>${clienteInfo.nome}</h4>
                    <p>${agenda.servico}</p>
                </div>
                <div class="payment-info">
                    <span class="payment-status ${paymentStatusClass}">${agenda.pagamento.status === 'pago' ? 'Pago' : 'A Pagar'}</span>
                    <span class="payment-method">${paymentMethodText}</span>
                </div>
                <div class="agenda-item-time">${agenda.horario}</div>
            `;
            agendaLista.appendChild(li);
        });
    }

    agendaControls.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            agendaControls.querySelectorAll('.btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            const view = e.target.dataset.view;
            renderizarAgenda(view);
        }
    });
    
    // Modal de Detalhes do Agendamento
    agendaLista.addEventListener('click', (e) => {
        const agendaItem = e.target.closest('.agenda-item');
        if (!agendaItem) return;

        const agendamentoId = parseInt(agendaItem.dataset.agendamentoId);
        const agendamento = agendamentosAtuais.find(a => a.id === agendamentoId);
        if (!agendamento) return;
        
        const clienteInfo = clientes.find(c => c.id === agendamento.clienteId);
        if (!clienteInfo) return;

        document.getElementById('agendamento-cliente-nome').textContent = `Agendamento de ${clienteInfo.nome}`;
        document.getElementById('info-cliente-nome').textContent = clienteInfo.nome;
        document.getElementById('info-servico').textContent = agendamento.servico;
        document.getElementById('info-valor').textContent = `R$ ${agendamento.valor.toFixed(2)}`;
        document.getElementById('info-hora').textContent = agendamento.horario;
        document.getElementById('info-observacao').textContent = agendamento.observacao || 'Nenhuma';
        document.getElementById('info-pagamento').textContent = agendamento.pagamento.tipo === 'dinheiro' ? 'Dinheiro' : `${agendamento.pagamento.tipo.toUpperCase()}`;
        document.getElementById('info-numero').textContent = clienteInfo.telefone;
        document.getElementById('info-total-cortes').textContent = clienteInfo.totalCortes;
        document.getElementById('info-data-criacao').textContent = clienteInfo.dataCriacao;
        
        document.getElementById('btn-concluir-agendamento').onclick = () => {
            showNotification(`Agendamento de ${clienteInfo.nome} concluído com sucesso!`, 'success');
            modalAgendamento.classList.remove('show');
        };

        document.getElementById('btn-cancelar-agendamento').onclick = () => {
            showConfirmation(`Tem certeza que deseja cancelar o agendamento de ${clienteInfo.nome}?`, (resposta) => {
                if (resposta) {
                    agendamentosHoje = agendamentosHoje.filter(a => a.id !== agendamentoId);
                    agendamentosSemana = agendamentosSemana.filter(a => a.id !== agendamentoId);
                    renderizarAgenda(agendaControls.querySelector('.active').dataset.view);
                    showNotification('Agendamento cancelado com sucesso!', 'success');
                    modalAgendamento.classList.remove('show');
                }
            });
        };
        modalAgendamento.classList.add('show');
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = document.getElementById(btn.dataset.modal);
            if (modal) { modal.classList.remove('show'); }
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
        }
    });

    // Gestão de Horários
    function renderizarHorarios() {
        horariosGrid.innerHTML = '<h2>Gestão de Horários</h2>';
        for (const dia in horariosTrabalho) {
            const horario = horariosTrabalho[dia];
            const diaHtml = document.createElement('div');
            diaHtml.classList.add('horario-dia');
            let horarioTexto = horario.ativo ? `${horario.inicio} - ${horario.fim}` : 'Dia de Folga';
            diaHtml.innerHTML = `
                <h4>${dia}</h4>
                <p><i class="fas fa-clock"></i> ${horarioTexto}</p>
                <div class="horario-acoes">
                    <button class="btn btn-icon editar-horario" data-dia="${dia}"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-icon" ${horario.ativo ? '' : 'disabled'}><i class="fas fa-plus"></i></button>
                </div>
            `;
            horariosGrid.appendChild(diaHtml);
        }
    }
    
    horariosGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('editar-horario')) {
            const dia = e.target.dataset.dia;
            const horario = horariosTrabalho[dia];
            document.getElementById('modal-horarios-titulo').textContent = `Editar Horário: ${dia}`;
            document.getElementById('dia-semana').value = dia;
            document.getElementById('horario-inicio').value = horario.inicio;
            document.getElementById('horario-fim').value = horario.fim;
            modalHorarios.classList.add('show');
        }
    });

    formHorarios.addEventListener('submit', (e) => {
        e.preventDefault();
        const dia = document.getElementById('dia-semana').value;
        const inicio = document.getElementById('horario-inicio').value;
        const fim = document.getElementById('horario-fim').value;

        horariosTrabalho[dia] = { inicio, fim, ativo: !!inicio && !!fim };
        renderizarHorarios();
        modalHorarios.classList.remove('show');
        showNotification(`Horário de ${dia} atualizado com sucesso!`, 'success');
    });

    // Gestão de Serviços
    function renderizarServicos() {
        servicosLista.innerHTML = '';
        servicos.forEach(servico => {
            const servicoItem = document.createElement('div');
            servicoItem.classList.add('servico-item');
            servicoItem.dataset.servicoId = servico.id;
            servicoItem.innerHTML = `
                <span>${servico.nome}</span>
                <span>${servico.duracao}min</span>
                <span>R$ ${servico.preco.toFixed(2)}</span>
                <div class="servico-acoes">
                    <i class="fas fa-edit editar-servico" title="Editar"></i>
                    <i class="fas fa-trash-alt deletar-servico" title="Excluir"></i>
                </div>
            `;
            servicosLista.appendChild(servicoItem);
        });
    }
    
    btnAddServico.addEventListener('click', () => { modalAddServico.classList.add('show'); });

    formAddServico.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('servico-nome').value;
        const duracao = parseInt(document.getElementById('servico-duracao').value);
        const preco = parseFloat(document.getElementById('servico-preco').value);

        const novoServico = { id: Date.now(), nome, duracao, preco };
        servicos.push(novoServico);
        renderizarServicos();
        modalAddServico.classList.remove('show');
        formAddServico.reset();
        showNotification('Serviço adicionado com sucesso!', 'success');
    });

    servicosLista.addEventListener('click', (e) => {
        if (e.target.classList.contains('deletar-servico')) {
            const servicoId = parseInt(e.target.closest('.servico-item').dataset.servicoId);
            showConfirmation('Tem certeza que deseja excluir este serviço?', (resposta) => {
                if (resposta) {
                    servicos = servicos.filter(s => s.id !== servicoId);
                    renderizarServicos();
                    showNotification('Serviço excluído com sucesso!', 'success');
                }
            });
        }
    });

    // Gestão de Clientes
    function renderizarClientes() {
        clientesLista.innerHTML = '';
        clientes.forEach(cliente => {
            const clienteItem = document.createElement('div');
            clienteItem.classList.add('cliente-item');
            clienteItem.innerHTML = `
                <span class="nome-cliente" data-id="${cliente.id}">${cliente.nome}</span>
                <span>${cliente.telefone}</span>
                <div class="cliente-acoes">
                    <i class="fas fa-history ver-historico" title="Ver Histórico" data-id="${cliente.id}"></i>
                    <i class="fas fa-trash-alt deletar" title="Excluir Cliente"></i>
                </div>
            `;
            clientesLista.appendChild(clienteItem);
        });
    }
    
    clientesLista.addEventListener('click', (e) => {
        if (e.target.classList.contains('ver-historico')) {
            const clienteId = e.target.dataset.id;
            const cliente = clientes.find(c => c.id == clienteId);
            document.getElementById('modal-cliente-nome').textContent = cliente.nome;
            document.getElementById('modal-cliente-telefone').textContent = cliente.telefone;
            document.getElementById('modal-cliente-email').textContent = cliente.email;
            const historicoUl = document.querySelector('#modal-historico ul');
            historicoUl.innerHTML = '';
            cliente.historico.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<span>${item.servico}</span><span>${item.data}</span>`;
                historicoUl.appendChild(li);
            });
            modalCliente.classList.add('show');
        } else if (e.target.classList.contains('deletar')) {
            const clienteId = parseInt(e.target.closest('.cliente-item').querySelector('.nome-cliente').dataset.id);
            showConfirmation('Tem certeza que deseja excluir este cliente?', (resposta) => {
                if (resposta) {
                    showNotification('Cliente excluído com sucesso!', 'success');
                }
            });
        }
    });

    function renderizarAtividades() {
        const recentActivityList = document.getElementById('recent-activity-list');
        recentActivityList.innerHTML = '';
        atividadesRecentes.forEach(atividade => {
            const li = document.createElement('li');
            li.classList.add('activity-item');
            let iconClass = '';
            let message = '';
            switch (atividade.type) {
                case 'agendamento': iconClass = 'fas fa-calendar-plus'; message = `<strong>${atividade.cliente}</strong> agendou um ${atividade.servico} às ${atividade.hora}`; break;
                case 'cancelamento': iconClass = 'fas fa-calendar-times'; message = `<strong>${atividade.cliente}</strong> cancelou o agendamento de ${atividade.servico}`; break;
                case 'novo_cliente': iconClass = 'fas fa-user-plus'; message = `<strong>${atividade.cliente}</strong> é um novo cliente!`; break;
            }
            li.innerHTML = `<i class="icon ${iconClass}"></i><div class="details">${message}</div>`;
            recentActivityList.appendChild(li);
        });
    }
    
    renderizarAtividades();
    renderizarAgenda('day');
    renderizarHorarios();
    renderizarServicos();
    renderizarClientes();
});