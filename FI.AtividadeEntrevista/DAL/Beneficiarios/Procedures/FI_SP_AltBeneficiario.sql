CREATE PROC FI_SP_AltBeneficiario
    @CPF           VARCHAR (14) ,
    @NOME          VARCHAR (100) ,
    @IDCLIENTE     BIGINT,
    @Id            BIGINT
AS
BEGIN
    UPDATE BENEFICIARIOS 
    SET 
        CPF = @CPF,
        NOME = @NOME, 
        IDCLIENTE = @IDCLIENTE
    WHERE Id = @Id
END
