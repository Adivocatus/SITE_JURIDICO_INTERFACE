document.addEventListener("DOMContentLoaded", function () {

    // NAVEGAÇÃO — só intercepta âncoras (#); links para outras páginas funcionam normalmente
    document.querySelectorAll('.navbar a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            const destino = link.getAttribute("href");

            if (destino === "#") {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
                return;
            }

            const elemento = document.querySelector(destino);

            if (elemento) {
                elemento.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });


    // ==========================================
    // BOTÕES
    // ==========================================

    const btnLogin = document.querySelector(".btn-login");

    const btnCadastro = document.querySelector("#btnCadastro");

    const botoesPrimarios = document.querySelectorAll(
        "button.btn-primary:not(#btnCadastro)"
    );

    const btnEspecialidades = document.querySelector(".btn-secondary");

    // ==========================================
    // FUNÇÃO PARA CRIAR MODAL
    // ==========================================

    function criarModal(conteudo) {
        const modal = document.createElement("div");
        modal.className = "modal";
        modal.innerHTML = `<div class="modal-conteudo"><button class="modal-fechar">&times;</button>${conteudo}</div>`;
        document.body.appendChild(modal);
        setTimeout(function () { modal.classList.add("ativo"); }, 10);
        modal.querySelector(".modal-fechar").addEventListener("click", function () { fecharModal(modal); });
        modal.addEventListener("click", function (e) { if (e.target === modal) fecharModal(modal); });
        document.addEventListener("keydown", function esc(e) {
            if (e.key === "Escape") { fecharModal(modal); document.removeEventListener("keydown", esc); }
        });
        return modal;
    }
    function fecharModal(modal) {
        modal.classList.remove("ativo");

        setTimeout(function () {
            modal.remove();
        }, 300);

    }


    // ==========================================
    // LOGIN
    // ==========================================

    if (btnLogin) {


        btnLogin.addEventListener("click", () => {

            const conteudo = `
        <div style="text-align: center; padding: 20px;">

            <h2>Área de Acesso</h2>

            <p>Selecione o tipo de acesso desejado:</p>

            <div style="
                display: flex;
                flex-direction: column;
                gap: 15px;
                margin-top: 25px;
            ">

                <button
                    type="button"
                    class="btn-primary"
                    id="btnAcessoCliente"
                    style="width: 100%;"
                >
                    Acessar como Cliente
                </button>

                <button
                    type="button"
                    class="btn-primary"
                    id="btnAcessoAdvogado"
                    style="width: 100%;"
                >
                    Acessar como Advogado
                </button>

            </div>

        </div>
    `;

            criarModal(conteudo);

            // Acesso do cliente
            document
                .querySelector("#btnAcessoCliente")
                .addEventListener("click", () => {

                    window.location.href = "area-cliente.html";

                });

            // Acesso do advogado
            document
                .querySelector("#btnAcessoAdvogado")
                .addEventListener("click", () => {

                    window.location.href = "area-advogado.html";

                });

        });


    }


    // ==========================================
    // FORMULÁRIO DE CONSULTORIA
    // ==========================================

    function abrirConsultoria() {
        const modal = criarModal(`
        <h2>Solicitar Consultoria</h2>
        <p class="modal-descricao">Preencha seus dados e nossa equipe entrará em contato.</p>
        <form id="formConsultoria">
            <label>Nome</label><input type="text" id="nomeCliente" placeholder="Seu nome completo" required>
            <label>E-mail</label><input type="email" id="emailCliente" placeholder="seuemail@email.com" required>
            <label>Telefone</label><input type="tel" id="telefoneCliente" placeholder="(31) 99999-9999" required>
            <label>Área jurídica</label>
            <select id="areaCliente" required>
                <option value="">Selecione uma área</option>
                <option>Direito Trabalhista</option><option>Direito Penal</option><option>Direito Tributário</option>
                <option>Direito Empresarial</option><option>Direito Imobiliário</option><option>Direito Digital</option>
            </select>
            <label>Descreva brevemente seu caso</label>
            <textarea id="mensagemCliente" placeholder="Conte brevemente como podemos ajudar..." required></textarea>
            <button type="submit" class="btn-primary modal-botao">Enviar Solicitação</button>
        </form>`);
        modal.querySelector("#formConsultoria").addEventListener("submit", async function (event) {
            event.preventDefault();
            const g = function (id) { return modal.querySelector(id).value.trim(); };
            const d = { nome: g("#nomeCliente"), email: g("#emailCliente"), telefone: g("#telefoneCliente"), area: g("#areaCliente"), mensagem: g("#mensagemCliente") };
            if (Object.values(d).some(function (v) { return v === ""; })) { alert("Preencha todos os campos."); return; }
            const r = await enviarSolicitacao(d);
            alert(r.status === "enviada"
                ? "Solicitação enviada!\nProtocolo: " + r.protocolo
                : "Não conseguimos conectar ao servidor agora.\nProtocolo: " + r.protocolo + "\nUse a página Consultoria para enviar por WhatsApp ou e-mail.");
            fecharModal(modal);

        });

    }


    // ==========================================
    // CADASTRO DE CLIENTE
    // ==========================================

    function abrirCadastro() {

        const modal = criarModal(`

        <h2>Cadastro de Cliente</h2>

        <p class="modal-descricao">
            Preencha seus dados para criar sua conta.
        </p>

        <form id="formCadastro">

            <label>Nome completo</label>
            <input
                type="text"
                id="nomeCadastro"
                placeholder="Digite seu nome completo"
                autocomplete="name"
                required
            >

            <label>Senha</label>
            <input
                type="password"
                id="senhaCadastro"
                placeholder="Crie uma senha"
                minlength="6"
                autocomplete="new-password"
                required
            >

            <label>CPF</label>
            <input
                type="text"
                id="cpfCadastro"
                placeholder="000.000.000-00"
                maxlength="14"
                inputmode="numeric"
                required
            >

            <label>Endereço</label>
            <input
                type="text"
                id="enderecoCadastro"
                placeholder="Digite seu endereço completo"
                maxlength="100"
                required
            >

            <label>Contato</label>
            <input
                type="text"
                id="contatoCadastro"
                placeholder="Telefone ou e-mail"
                maxlength="50"
                required
            >

            <button type="submit" class="btn-primary modal-botao">
                Criar cadastro
            </button>

        </form>
    `);

        const form = modal.querySelector("#formCadastro");

        const cpf = modal.querySelector("#cpfCadastro");

        // Máscara do CPF
        cpf.addEventListener("input", function () {

            let v = cpf.value.replace(/\D/g, "").slice(0, 11);

            v = v.replace(/(\d{3})(\d)/, "$1.$2");
            v = v.replace(/(\d{3})(\d)/, "$1.$2");
            v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

            cpf.value = v;

        });

        // Validação do CPF
        function validarCPF(valor) {

            const d = valor.replace(/\D/g, "");

            if (d.length !== 11 || /^(\d)\1+$/.test(d)) {
                return false;
            }

            for (let t = 9; t < 11; t++) {

                let soma = 0;

                for (let i = 0; i < t; i++) {
                    soma += Number(d[i]) * (t + 1 - i);
                }

                const digito = (soma * 10 % 11) % 10;

                if (digito !== Number(d[t])) {
                    return false;
                }
            }

            return true;
        }

        // Envio do cadastro
        form.addEventListener("submit", async function (event) {

            event.preventDefault();

            const nome = modal.querySelector("#nomeCadastro").value.trim();
            const senha = modal.querySelector("#senhaCadastro").value;
            const documento = cpf.value;
            const endereco = modal.querySelector("#enderecoCadastro").value.trim();
            const contato = modal.querySelector("#contatoCadastro").value.trim();

            if (nome.split(/\s+/).length < 2) {
                alert("Informe seu nome completo.");
                return;
            }

            if (senha.length < 6) {
                alert("A senha deve possuir pelo menos 6 caracteres.");
                return;
            }

            if (!validarCPF(documento)) {
                alert("Informe um CPF válido.");
                return;
            }

            if (endereco.length < 5) {
                alert("Informe seu endereço completo.");
                return;
            }

            if (contato.length < 8) {
                alert("Informe um contato válido.");
                return;
            }

            const botao = form.querySelector("button[type=submit]");

            botao.disabled = true;
            botao.textContent = "Cadastrando...";

            try {

                await Api.cadastrar({

                    NomeCliente: nome,
                    SenhaCliente: senha,
                    CPF_Cliente: documento,
                    EnderecoClientes: endereco,
                    ContatoCliente: contato,

                    // Campo exigido atualmente pela API.
                    // Não será exibido no formulário.
                    DadosJuridicosClientes: "-"

                });

                alert(
                    "Cadastro realizado com sucesso!\n\n" +
                    "Agora você já pode acessar sua Área do Cliente."
                );

                fecharModal(modal);

            } catch (erro) {

                alert(
                    "Não foi possível realizar o cadastro.\n\n" +
                    erro.message
                );

                botao.disabled = false;
                botao.textContent = "Criar cadastro";

            }

        });

    }


    // ==========================================
    // BOTÕES PRINCIPAIS
    // ==========================================

    botoesPrimarios.forEach(function (botao) {

        botao.addEventListener("click", function () {

            abrirConsultoria();

        });

    });

    // ==========================================
    // BOTÃO REALIZAR CADASTRO
    // ==========================================

    if (btnCadastro) {

        btnCadastro.addEventListener("click", function () {

            abrirEscolhaCadastro();

        });

    }


    // ==========================================
    // BOTÃO ESPECIALIDADES
    const btnEsp = document.querySelector(".btn-secondary");
    if (btnEsp) btnEsp.addEventListener("click", function () {
        const el = document.querySelector("#especialidades");
        if (el) el.scrollIntoView({ behavior: "smooth" });
    });

    // HEADER AO ROLAR
    const header = document.querySelector(".header");
    window.addEventListener("scroll", function () {
        if (header) header.style.background = window.scrollY > 50 ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0.7)";
    });

        // ==========================================
    // ESCOLHA DO TIPO DE CADASTRO
    // ==========================================
    function abrirEscolhaCadastro() {
        const modal = criarModal(`
        <div style="text-align:center; padding:20px;">
            <h2>Realizar Cadastro</h2>
            <p>Selecione o tipo de cadastro desejado:</p>
            <div style="display:flex; flex-direction:column; gap:15px; margin-top:25px;">
                <button type="button" class="btn-primary" id="btnCadCliente">Cadastrar como Cliente</button>
                <button type="button" class="btn-primary" id="btnCadAdvogado">Cadastrar como Advogado</button>
            </div>
        </div>`);

        modal.querySelector("#btnCadCliente").onclick = () => { fecharModal(modal); abrirCadastro(); };
        modal.querySelector("#btnCadAdvogado").onclick = () => { fecharModal(modal); abrirCadastroAdvogado(); };
    }

    // ==========================================
    // CADASTRO DE ADVOGADO
    // ==========================================
    function abrirCadastroAdvogado() {
        const modal = criarModal(`
        <h2>Cadastro de Advogado</h2>
        <p class="modal-descricao">Preencha seus dados para criar sua conta.</p>
        <form>
            <label>Nome completo</label><input name="nome" maxlength="100" required>
            <label>Senha</label><input name="senha" type="password" minlength="6" autocomplete="new-password" required>
            <label>CPF</label><input name="cpf" maxlength="14" inputmode="numeric" placeholder="000.000.000-00" required>
            <label>Contato</label><input name="contato" maxlength="50" placeholder="Telefone ou e-mail" required>
            <label>Registro na OAB</label><input name="registro" maxlength="30" placeholder="OAB/MG 000.000" required>
            <label>Área de atuação</label>
            <select name="area" required>
                <option value="">Selecione uma área</option>
                <option>Direito Trabalhista</option><option>Direito Penal</option><option>Direito Tributário</option>
                <option>Direito Empresarial</option><option>Direito Imobiliário</option><option>Direito Digital</option>
            </select>
            <label>Código do escritório</label><input name="codigo" type="password" required>
            <button type="submit" class="btn-primary modal-botao">Criar cadastro</button>
        </form>`);

        const form = modal.querySelector("form");
        const { cpf } = form.elements;

        cpf.oninput = () => cpf.value = cpf.value.replace(/\D/g, "").slice(0, 11)
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

        form.onsubmit = async (e) => {
            e.preventDefault();
            const dados = Object.fromEntries(new FormData(form));

            if (dados.cpf.replace(/\D/g, "").length !== 11) {
                alert("Informe o CPF completo.");
                return;
            }

            const botao = form.querySelector("button[type=submit]");
            botao.disabled = true;

            try {
                await Api.req("/cadastro-advogado", { method: "POST", body: JSON.stringify(dados) });
                alert("Cadastro realizado! Agora você já pode acessar a Área do Advogado.");
                fecharModal(modal);
            } catch (erro) {
                alert("Não foi possível realizar o cadastro.\n\n" + erro.message);
                botao.disabled = false;
            }
        };
    }

});