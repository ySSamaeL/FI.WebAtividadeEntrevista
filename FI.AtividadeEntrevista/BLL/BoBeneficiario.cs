using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FI.AtividadeEntrevista.BLL
{
    public class BoBeneficiario
    {
        /// <summary>
        /// Inclui um novo beneficiário
        /// </summary>
        /// <param name="beneficiario">Objeto de beneficiário</param>
        public long Incluir(DML.Beneficiario beneficiario)
        {
            DAL.DaoBeneficiario ben = new DAL.DaoBeneficiario();
            return ben.Incluir(beneficiario);
        }

        /// <summary>
        /// Altera um beneficiário
        /// </summary>
        /// <param name="beneficiario">Objeto de beneficiário</param>
        public void Alterar(DML.Beneficiario beneficiario)
        {
            DAL.DaoBeneficiario ben = new DAL.DaoBeneficiario();
            ben.Alterar(beneficiario);
        }

        /// <summary>
        /// Consulta o beneficiário pelo id
        /// </summary>
        /// <param name="id">id do beneficiário</param>
        /// <returns></returns>
        public DML.Beneficiario Consultar(long id)
        {
            DAL.DaoBeneficiario ben = new DAL.DaoBeneficiario();
            return ben.Consultar(id);
        }

        /// <summary>
        /// Excluir o beneficiário pelo id
        /// </summary>
        /// <param name="id">id do beneficiário</param>
        /// <returns></returns>
        public void Excluir(long id)
        {
            DAL.DaoBeneficiario ben = new DAL.DaoBeneficiario();
            ben.Excluir(id);
        }

        /// <summary>
        /// Lista os beneficiários de um cliente
        /// </summary>
        public List<DML.Beneficiario> Listar(long idCliente)
        {
            DAL.DaoBeneficiario ben = new DAL.DaoBeneficiario();
            return ben.Listar(idCliente);
        }

        /// <summary>
        /// VerificaExistencia
        /// </summary>
        /// <param name="CPF"></param>
        /// <param name="IdCliente"></param>
        /// <returns></returns>
        public bool VerificarExistencia(string CPF, long IdCliente)
        {
            DAL.DaoBeneficiario ben = new DAL.DaoBeneficiario();
            return ben.VerificarExistencia(CPF, IdCliente);
        }

        /// <summary>
        /// Sincroniza os beneficiários de um cliente
        /// Remove beneficiários que não estão na lista enviada
        /// Insere novos beneficiários (Id = 0)
        /// Atualiza beneficiários existentes (Id > 0)
        /// </summary>
        /// <param name="idCliente">ID do cliente</param>
        /// <param name="beneficiarios">Lista de beneficiários a sincronizar</param>
        public void SincronizarBeneficiarios(long idCliente, List<DML.Beneficiario> beneficiarios)
        {
            if (idCliente <= 0)
            {
                throw new ArgumentException("ID do cliente inválido", nameof(idCliente));
            }

            DAL.DaoBeneficiario dao = new DAL.DaoBeneficiario();

            // 1. Obter beneficiários existentes no banco
            var benefExistentes = dao.Listar(idCliente);

            // 2. Identificar e excluir beneficiários que não estão mais na lista
            if (benefExistentes != null && benefExistentes.Any())
            {
                foreach (var benefExistente in benefExistentes)
                {
                    // Se não existe na lista enviada, exclui
                    bool existeNaLista = beneficiarios != null && 
                                         beneficiarios.Any(b => b.Id == benefExistente.Id);
                    
                    if (!existeNaLista)
                    {
                        dao.Excluir(benefExistente.Id);
                    }
                }
            }

            // 3. Inserir ou atualizar beneficiários da lista
            if (beneficiarios != null && beneficiarios.Any())
            {
                foreach (var beneficiario in beneficiarios)
                {
                    // Garante que o IdCliente está correto
                    beneficiario.IdCliente = idCliente;

                    if (beneficiario.Id > 0)
                    {
                        // Atualizar existente
                        dao.Alterar(beneficiario);
                    }
                    else
                    {
                        // Incluir novo
                        dao.Incluir(beneficiario);
                    }
                }
            }
        }
    }
}
