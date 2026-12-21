
# ============================================================
# TRATAMENTO E VALIDAÇÃO DOS DADOS DE VENDAS
# ============================================================

import pandas as pd


def tratar_vendas(df):

    """
    Recebe o DataFrame extraído do SQL Server,
    aplica conversões de tipos e validações básicas
    e retorna uma cópia tratada.
    """

    # --------------------------------------------------------
    # 1. PRESERVAR O DATAFRAME ORIGINAL
    # --------------------------------------------------------

    df = df.copy()

    # --------------------------------------------------------
    # 2. CONVERTER A COLUNA DE DATA
    # --------------------------------------------------------

    df["data"] = pd.to_datetime(
        df["data"],
        errors="coerce"
    )

    # --------------------------------------------------------
    # 3. GARANTIR OS TIPOS DAS COLUNAS NUMÉRICAS
    # --------------------------------------------------------

    colunas_numericas = [
        "quantidade",
        "custo_fabricacao",
        "preco_venda",
        "vendas_brutas",
        "valor_desconto",
        "vendas",
        "custo_venda",
        "lucro"
    ]

    for coluna in colunas_numericas:

        df[coluna] = pd.to_numeric(
            df[coluna],
            errors="raise"
        )

    # --------------------------------------------------------
    # 4. VERIFICAR VALORES NULOS
    # --------------------------------------------------------

    valores_nulos = df.isnull().sum()

    # --------------------------------------------------------
    # 5. VERIFICAR DUPLICIDADES
    # --------------------------------------------------------

    linhas_duplicadas = df.duplicated().sum()

    ids_duplicados = df["id_linha"].duplicated().sum()

    # --------------------------------------------------------
    # 6. VALIDAR CONSISTÊNCIA ENTRE DATA, ANO E MÊS
    # --------------------------------------------------------

    datas_inconsistentes = (
        (df["data"].dt.year != df["ano"]) |
        (df["data"].dt.month != df["mes"])
    ).sum()

    # --------------------------------------------------------
    # 7. RETORNAR DADOS TRATADOS E RESULTADOS
    # --------------------------------------------------------

    return df, {
        "valores_nulos": valores_nulos,
        "linhas_duplicadas": linhas_duplicadas,
        "ids_duplicados": ids_duplicados,
        "datas_invalidas": df["data"].isnull().sum(),
        "datas_inconsistentes": datas_inconsistentes
    }
