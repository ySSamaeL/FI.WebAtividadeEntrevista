var FI = FI || {};

// Utilitários gerais

FI.Utils = (function () {
    'use strict';

    /**
     * Valida CPF usando o algoritmo oficial brasileiro
     * @param {string} cpf 
     * @returns {boolean} true se CPF é válido
     */
    function validarCPF(cpf) {
        if (!cpf) return false;

        cpf = cpf.replace(/[^\d]+/g, '');
        
        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
            return false;
        }

        var soma = 0;
        var resto;

        // Valida primeiro dígito verificador
        for (var i = 1; i <= 9; i++) {
            soma = soma + parseInt(cpf.substring(i - 1, i)) * (11 - i);
        }
        resto = (soma * 10) % 11;

        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(cpf.substring(9, 10))) return false;

        soma = 0;

        // Valida segundo dígito verificador
        for (var i = 1; i <= 10; i++) {
            soma = soma + parseInt(cpf.substring(i - 1, i)) * (12 - i);
        }
        resto = (soma * 10) % 11;

        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(cpf.substring(10, 11))) return false;

        return true;
    }

    /**
     * Mascara de formatação
     * @param {string} cpf - CPF sem formatação
     * @returns {string} CPF formatado (XXX.XXX.XXX-XX)
     */
    function formatarCPF(cpf) {
        if (!cpf) return '';

        var value = cpf.replace(/\D/g, '');
        
        if (value.length <= 11) {
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        }

        return value;
    }

    /**
     * Aplica máscara de CPF em um campo input
     * @param {string} selector - Seletor jQuery do campo
     */
    function aplicarMascaraCPF(selector) {
        $(selector).on('input', function () {
            var value = $(this).val();
            $(this).val(formatarCPF(value));
        });
    }

    /**
     * Escapa HTML
     * @param {string} text - Texto paraa ser escapado
     * @returns {string} Texto com HTML escapado
     */
    function escapeHtml(text) {
        if (!text) return '';
        
        var map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }

    /**
     * Modal de diálogo
     * @param {string} titulo
     * @param {string} texto 
     */

    function mostrarModal(titulo, texto) {
        var modalId = 'modal-' + Date.now();

        // Cria modal usando jQuery
        var $modal = $('<div>')
            .attr('id', modalId)
            .addClass('modal fade')
            .attr('tabindex', '-1')
            .attr('role', 'dialog');

        var $modalDialog = $('<div>').addClass('modal-dialog');
        var $modalContent = $('<div>').addClass('modal-content');

        // Header
        var $modalHeader = $('<div>').addClass('modal-header');
        
        var $closeBtn = $('<button>')
            .attr('type', 'button')
            .addClass('close')
            .attr('data-dismiss', 'modal')
            .attr('aria-label', 'Close')
            .html('<span aria-hidden="true">&times;</span>');

        var $title = $('<h4>')
            .addClass('modal-title')
            .text(titulo); // Usa .text() para escapar HTML

        $modalHeader.append($closeBtn).append($title);

        // Body
        var $modalBody = $('<div>')
            .addClass('modal-body')
            .append($('<p>').text(texto)); // Usa .text() para escapar HTML

        // Footer
        var $modalFooter = $('<div>')
            .addClass('modal-footer');

        var $btnFechar = $('<button>')
            .attr('type', 'button')
            .addClass('btn btn-default')
            .attr('data-dismiss', 'modal')
            .text('Fechar');

        $modalFooter.append($btnFechar);

        // Monta estrutura
        $modalContent.append($modalHeader).append($modalBody).append($modalFooter);
        $modalDialog.append($modalContent);
        $modal.append($modalDialog);

        // Adiciona ao body e exibe
        $('body').append($modal);
        $modal.modal('show');

        // Remove modal do DOM após fechar
        $modal.on('hidden.bs.modal', function () {
            $(this).remove();
        });
    }

    // API pública
    return {
        validarCPF: validarCPF,
        formatarCPF: formatarCPF,
        aplicarMascaraCPF: aplicarMascaraCPF,
        escapeHtml: escapeHtml,
        mostrarModal: mostrarModal
    };
})();

/**
 * funções globais apontando para FI.Utils
 */
function validarCPF(cpf) {
    return FI.Utils.validarCPF(cpf);
}

function ModalDialog(titulo, texto) {
    FI.Utils.mostrarModal(titulo, texto, 'info');
}