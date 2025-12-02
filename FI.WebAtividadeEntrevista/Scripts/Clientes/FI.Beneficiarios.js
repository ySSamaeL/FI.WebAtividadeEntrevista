
// Encapsulamento em IIFE para evitar poluição do escopo global
var FI = FI || {};
FI.Beneficiarios = (function () {
    'use strict';

    // Array privado para armazenar beneficiários temporariamente
    var beneficiarios = [];

    function init() {
        // Máscara de CPF para beneficiárioo
        FI.Utils.aplicarMascaraCPF('#beneficiarioCPF');

        // Botão modal de gerenciar beneficiários
        $('#btnGerenciarBeneficiarios').click(function () {
            limparFormBeneficiario();
            atualizarGridBeneficiarios();
            $('#modalBeneficiarios').modal('show');
        });

        // Botão incluir beneficiário
        $('#btnIncluirBeneficiario').click(function () {
            incluirBeneficiario();
        });

        // Permitir Enter para incluir
        $('#beneficiarioCPF, #beneficiarioNome').on('keypress', function (e) {
            if (e.which === 13) {
                e.preventDefault();
                incluirBeneficiario();
            }
        });
    }

    // Limpa o formulário de beneficiário
    
    function limparFormBeneficiario() {
        $('#beneficiarioId').val('0');
        $('#beneficiarioIndex').val('-1');
        $('#beneficiarioCPF').val('');
        $('#beneficiarioNome').val('');
        $('#beneficiarioCPF').prop('disabled', false);
        $('#btnIncluirBeneficiario').text('Incluir');
    }

    // Inclui ou altera um beneficiário
    function incluirBeneficiario() {
        var cpf = $('#beneficiarioCPF').val();
        var nome = $('#beneficiarioNome').val();
        var index = parseInt($('#beneficiarioIndex').val());

        // Validações
        if (!cpf || !nome) {
            FI.Utils.mostrarModal("Erro de validação", "Todos os campos são obrigatórios.");
            return;
        }

        if (!FI.Utils.validarCPF(cpf)) {
            FI.Utils.mostrarModal("Erro de validação", "CPF inválido.");
            return;
        }

        // Verificar se CPF já existe exceto se estiver editando o mesmo
        var cpfExiste = beneficiarios.some(function (b, i) {
            return b.CPF === cpf && i !== index;
        });

        if (cpfExiste) {
            FI.Utils.mostrarModal("Erro de validação", "Já existe um beneficiário com este CPF.");
            return;
        }

        var beneficiario = {
            Id: parseInt($('#beneficiarioId').val()),
            CPF: cpf,
            Nome: nome
        };

        if (index >= 0) {
            // Editando
            beneficiarios[index] = beneficiario;
        } else {
            // Adicionando
            beneficiarios.push(beneficiario);
        }

        atualizarGridBeneficiarios();
        limparFormBeneficiario();
        $('#beneficiarioCPF').focus();
    }

    /**
     * Att Grid de beneficiários
     * jQuery para criar elementos 
     */
    function atualizarGridBeneficiarios() {
        var $tbody = $('#gridBeneficiarios tbody');
        $tbody.empty();

        if (beneficiarios.length === 0) {
            var $emptyRow = $('<tr>')
                .append($('<td colspan="3" class="text-center">').text('Nenhum beneficiário cadastrado'));
            $tbody.append($emptyRow);
            return;
        }

        beneficiarios.forEach(function (beneficiario, index) {
            var $row = $('<tr>');
            
            // Usa .text() para escapar HTML automaticamente para segurança contra XSS
            $row.append($('<td>').text(beneficiario.CPF));
            $row.append($('<td>').text(beneficiario.Nome));
            
            var $actions = $('<td style="text-align: right;">');
            
            // Cria botões 
            var $btnAlterar = $('<button>')
                .attr('type', 'button')
                .addClass('btn btn-primary btn-sm')
                .text('Alterar')
                .data('index', index)
                .on('click', function() {
                    alterarBeneficiario($(this).data('index'));
                });
            
            var $btnExcluir = $('<button>')
                .attr('type', 'button')
                .addClass('btn btn-danger btn-sm')
                .text('Excluir')
                .data('index', index)
                .on('click', function() {
                    excluirBeneficiario($(this).data('index'));
                });
            
            $actions.append($btnAlterar).append(' ').append($btnExcluir);
            $row.append($actions);
            $tbody.append($row);
        });
    }

    /**
     * Prepara formulário para alterar beneficiário
     * @param {number} index - Índice do beneficiário no array
     */
    function alterarBeneficiario(index) {
        var beneficiario = beneficiarios[index];
        $('#beneficiarioId').val(beneficiario.Id);
        $('#beneficiarioIndex').val(index);
        $('#beneficiarioCPF').val(beneficiario.CPF);
        $('#beneficiarioNome').val(beneficiario.Nome);
        $('#btnIncluirBeneficiario').text('Alterar');
        $('#beneficiarioNome').focus();
    }

    /**
     * Exclui um beneficiário
     * @param {number} index 
     */
    function excluirBeneficiario(index) {
        if (confirm('Deseja realmente excluir este beneficiário?')) {
            beneficiarios.splice(index, 1);
            atualizarGridBeneficiarios();
            limparFormBeneficiario();
        }
    }

    /**
     * Carrega beneficiários existentes para uso na alteração
     * @param {Array} listaBeneficiarios - Lista de beneficiários do server
     */
    function carregarBeneficiarios(listaBeneficiarios) {
        if (listaBeneficiarios && listaBeneficiarios.length > 0) {
            beneficiarios = listaBeneficiarios;
        }
    }

    /**
     * Retorna array de beneficiários para envio ao server
     * @returns {Array} 
     */
    function obterBeneficiarios() {
        return beneficiarios;
    }

    // Limpar
    function limparTodosBeneficiarios() {
        beneficiarios = [];
        atualizarGridBeneficiarios();
    }

    // API pública
    return {
        init: init,
        carregarBeneficiarios: carregarBeneficiarios,
        obterBeneficiarios: obterBeneficiarios,
        limparTodosBeneficiarios: limparTodosBeneficiarios
    };
})();

// Inicializa quando o DOM estiver pronto
$(document).ready(function () {
    FI.Beneficiarios.init();
});

// Funções globais para interação com outros scripts
function carregarBeneficiarios(listaBeneficiarios) {
    FI.Beneficiarios.carregarBeneficiarios(listaBeneficiarios);
}

function obterBeneficiarios() {
    return FI.Beneficiarios.obterBeneficiarios();
}

function limparBeneficiarios() {
    FI.Beneficiarios.limparTodosBeneficiarios();
}


