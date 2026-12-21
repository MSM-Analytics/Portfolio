
from sqlalchemy import text
from config.database import engine

try:

    with engine.connect() as conexao:

        resultado = conexao.execute(
            text("""
                SELECT
                    @@SERVERNAME AS Servidor,
                    DB_NAME() AS Banco,
                    GETDATE() AS Data_Conexao
            """)
        )

        dados = resultado.fetchone()

        print("\nCONEXÃO REALIZADA COM SUCESSO!")
        print("--------------------------------")
        print("Servidor:", dados.Servidor)
        print("Banco:", dados.Banco)
        print("Data:", dados.Data_Conexao)

except Exception as erro:

    print("\nERRO NA CONEXÃO!")
    print("--------------------------------")
    print(erro)
