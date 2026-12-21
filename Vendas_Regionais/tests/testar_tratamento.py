
# ============================================================
# TESTE DE TRATAMENTO DOS DADOS
# ============================================================

from services.vendas import carregar_vendas
from services.tratamento import tratar_vendas


try:

    # 1. EXTRAIR DADOS
    df_original = carregar_vendas()

    # 2. TRATAR DADOS
    df_tratado, validacoes = tratar_vendas(df_original)

    # 3. RESULTADOS
    print("\n========================================")
    print("VALIDAÇÃO DO TRATAMENTO")
    print("========================================")

    print("\nTOTAL DE REGISTROS:")
    print(len(df_tratado))

    print("\nTIPOS DE DADOS:")
    print(df_tratado.dtypes)

    print("\nVALORES NULOS:")
    print(validacoes["valores_nulos"])

    print("\nLINHAS DUPLICADAS:")
    print(validacoes["linhas_duplicadas"])

    print("\nIDS DUPLICADOS:")
    print(validacoes["ids_duplicados"])

    print("\nDATAS INVÁLIDAS:")
    print(validacoes["datas_invalidas"])

    print("\nDATAS INCONSISTENTES:")
    print(validacoes["datas_inconsistentes"])

    print("\nPRIMEIROS REGISTROS:")
    print(df_tratado.head())

    print("\nTRATAMENTO CONCLUÍDO!")

except Exception as erro:

    print("\nERRO NO TRATAMENTO:")
    print(erro)
