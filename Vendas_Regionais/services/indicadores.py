
import pandas as pd


def calcular_indicadores_gerais(df):
    """
    Calcula os principais indicadores gerais de vendas.

    Parâmetro:
        df: DataFrame tratado com os registros de vendas.

    Retorno:
        Dicionário com os indicadores calculados.
    """

    # =====================================================
    # 1. TOTAIS FINANCEIROS E OPERACIONAIS
    # =====================================================

    vendas_brutas = df["vendas_brutas"].sum()
    descontos = df["valor_desconto"].sum()
    vendas_liquidas = df["vendas"].sum()
    custo_vendas = df["custo_venda"].sum()
    lucro = df["lucro"].sum()
    quantidade = df["quantidade"].sum()

    total_registros = len(df)

    # =====================================================
    # 2. INDICADORES PERCENTUAIS
    # =====================================================

    margem_lucro = (
        lucro / vendas_liquidas
        if vendas_liquidas != 0 else 0
    )

    percentual_desconto = (
        descontos / vendas_brutas
        if vendas_brutas != 0 else 0
    )

    participacao_custo = (
        custo_vendas / vendas_liquidas
        if vendas_liquidas != 0 else 0
    )

    # =====================================================
    # 3. INDICADORES MÉDIOS
    # =====================================================

    preco_medio_unitario = (
        vendas_liquidas / quantidade
        if quantidade != 0 else 0
    )

    valor_medio_registro = (
        vendas_liquidas / total_registros
        if total_registros != 0 else 0
    )

    # =====================================================
    # 4. ORGANIZAÇÃO DO RESULTADO
    # =====================================================

    indicadores = {
        "total_registros": total_registros,
        "quantidade_vendida": quantidade,

        "vendas_brutas": vendas_brutas,
        "descontos": descontos,
        "vendas_liquidas": vendas_liquidas,
        "custo_vendas": custo_vendas,
        "lucro": lucro,

        "margem_lucro": margem_lucro,
        "percentual_desconto": percentual_desconto,
        "participacao_custo": participacao_custo,

        "preco_medio_unitario": preco_medio_unitario,
        "valor_medio_registro": valor_medio_registro
    }

    return indicadores
