
/* api.js — configuração e comunicação com a API Flask */

const BC = {
    email: 'atvocatusjuris@gmail.com',
    whatsapp: '5531900000000'
};

const Api = {

    // Endereço da API Flask
    base: 'http://127.0.0.1:5000',

    // Função central de comunicação
    async req(path, opt = {}) {

        let resposta;

        try {

            resposta = await fetch(Api.base + path, {
                ...opt,
                headers: {
                    'Content-Type': 'application/json',
                    ...(opt.headers || {})
                }
            });

        } catch (erro) {

            console.error('Erro de conexão com a API:', erro);

            throw new Error(
                'Não foi possível conectar à API Flask. ' +
                'Verifique se o servidor está funcionando, ' +
                'o endereço da API e a configuração CORS.'
            );
        }

        let dados = {};

        try {
            dados = await resposta.json();
        } catch (erro) {
            dados = {};
        }

        if (!resposta.ok) {

            console.error('Erro retornado pela API:', dados);

            throw new Error(
                dados.description ||
                dados.erro ||
                'Erro HTTP ' + resposta.status
            );
        }

        return resposta.status === 204 ? null : dados;
    },

    // Consulta advogados
    advogados: () => Api.req('/tabelaadvogadosassociados'),

    // Cadastro de clientes
    cadastrar: d => Api.req('/tabelacliente', {
        method: 'POST',
        body: JSON.stringify(d)
    }),

    // Login de clientes
    login: d => Api.req('/login', {
        method: 'POST',
        body: JSON.stringify(d)
    }),

    // Solicitações de consultoria
    solicitar: d => Api.req('/solicitacoes', {
        method: 'POST',
        body: JSON.stringify(d)
    })
};


// Controle de sessão
const Sessao = {

    get() {
        try {
            return JSON.parse(sessionStorage.getItem('bc-user'));
        } catch {
            return null;
        }
    },

    set(u) {
        sessionStorage.setItem('bc-user', JSON.stringify(u));
    },

    clear() {
        sessionStorage.removeItem('bc-user');
    }

};


/* Envia solicitação de consultoria */

async function enviarSolicitacao(d) {

    d.protocolo =
        'BC-' +
        new Date().toISOString().slice(0, 10).replace(/-/g, '') +
        '-' +
        Math.floor(1000 + Math.random() * 9000);

    try {

        await Api.solicitar(d);

        d.status = 'enviada';

    } catch (e) {

        console.error('Falha ao enviar solicitação:', e);

        d.status = 'pendente';
        d.erro = e.message;

    }

    try {

        const l = JSON.parse(
            localStorage.getItem('bc-solicitacoes') || '[]'
        );

        l.unshift({
            protocolo: d.protocolo,
            area: d.area,
            status: d.status,
            data: new Date().toLocaleString('pt-BR')
        });

        localStorage.setItem(
            'bc-solicitacoes',
            JSON.stringify(l.slice(0, 30))
        );

    } catch (e) {
        console.error('Erro ao salvar solicitação localmente:', e);
    }

    return d;
}