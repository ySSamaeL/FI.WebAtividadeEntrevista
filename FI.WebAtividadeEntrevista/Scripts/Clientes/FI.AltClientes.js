

/**
 * FI.AltClientes.js - Alteração de clientes
 * Depende de: FI.Common.js, FI.Beneficiarios.js
 */

$(document).ready(function () {
    // Aplica máscara de CPF usando utilitário compartilhado
    FI.Utils.aplicarMascaraCPF('#CPF');
    
    if (obj) {
        $('#formCadastro #Nome').val(obj.Nome);
        $('#formCadastro #CPF').val(obj.CPF);
        $('#formCadastro #CEP').val(obj.CEP);
        $('#formCadastro #Email').val(obj.Email);
        $('#formCadastro #Sobrenome').val(obj.Sobrenome);
        $('#formCadastro #Nacionalidade').val(obj.Nacionalidade);
        $('#formCadastro #Estado').val(obj.Estado);
        $('#formCadastro #Cidade').val(obj.Cidade);
        $('#formCadastro #Logradouro').val(obj.Logradouro);
        $('#formCadastro #Telefone').val(obj.Telefone);
        
        // Carregar beneficiários se existirem
        if (obj.Beneficiarios && obj.Beneficiarios.length > 0) {
            carregarBeneficiarios(obj.Beneficiarios);
        }
    }

    $('#formCadastro').submit(function (e) {
        e.preventDefault();
        
        // Valida CPF usando utilitário compartilhado
        if (!FI.Utils.validarCPF($(this).find("#CPF").val())) {
            FI.Utils.mostrarModal("Erro de validação", "CPF inválido.");
            return;
        }
        
        $.ajax({
            url: urlPost,
            method: "POST",
            data: {
                "NOME": $(this).find("#Nome").val(),
                "CPF": $(this).find("#CPF").val(),
                "CEP": $(this).find("#CEP").val(),
                "Email": $(this).find("#Email").val(),
                "Sobrenome": $(this).find("#Sobrenome").val(),
                "Nacionalidade": $(this).find("#Nacionalidade").val(),
                "Estado": $(this).find("#Estado").val(),
                "Cidade": $(this).find("#Cidade").val(),
                "Logradouro": $(this).find("#Logradouro").val(),
                "Telefone": $(this).find("#Telefone").val(),
                "Beneficiarios": obterBeneficiarios()
            },
            error: function (r) {
                if (r.status === 400) {
                    FI.Utils.mostrarModal("Ocorreu um erro", r.responseJSON);
                } else if (r.status === 500) {
                    FI.Utils.mostrarModal("Ocorreu um erro", "Ocorreu um erro interno no servidor.");
                } else {
                    FI.Utils.mostrarModal("Ocorreu um erro", "Erro desconhecido ao processar requisição.");
                }
            },
            success: function (r) {
                FI.Utils.mostrarModal("Sucesso!", r);
                $("#formCadastro")[0].reset();                                
                window.location.href = urlRetorno;
            }
        });
    });
});

