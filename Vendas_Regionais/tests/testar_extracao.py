
# ============================================================
# TESTE DE EXTRAÇÃO DOS DADOS
# ============================================================

from services.vendas import carregar_vendas


try:

    df = carregar_vendas()

    print("\n========================================")
    print("TESTE DE EXTRAÇÃO")
    print("========================================")

    print("\nTOTAL DE REGISTROS:")
    print(len(df))

    print("\nCOLUNAS EXTRAÍDAS:")
    print(df.columns.tolist())

    print("\nTIPOS DE DADOS:")
    print(df.dtypes)

    print("\nPRIMEIROS REGISTROS:")
    print(df.head())

    print("\nINFORMAÇÕES GERAIS:")
    print(df.info())

    print("\nEXTRAÇÃO CONCLUÍDA!")

except Exception as erro:

    print("\nERRO NA EXTRAÇÃO:")
    print(erro)
