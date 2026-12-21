
import pandas as pd


def calcular_indicadores_dimensao(df, dimensao):
    """
    Calcula indicadores agrupados por uma dimensão.

    Dimensões disponíveis:
        produto
        pais
        segmento
        faixa_desconto
    """

    # =====================================================
    # 1. VALIDAR A DIMENSÃO
    # =====================================================

    dimensoes_validas = [
        "produto",
        "pais",
        "segmento",
        "faixa_desconto"
    ]

    if dimensao not in dimensoes_validas:
        raise ValueError(
            f"Dimensão inválida: {dimensao}. "
            f"Utilize: {dimensoes_validas}"
        )

    if dimensao not in df.columns:
        raise ValueError(
            f"A coluna {dimensao} não existe no DataFrame."
        )

    # =====================================================
    # 2. AGRUPAR OS DADOS
    # =====================================================

    resultado = (
        df.groupby(dimensao)
        .agg(
            total_registros=("id_linha", "count"),
            quantidade_vendida=("quantidade", "sum"),
            vendas_brutas=("vendas_brutas", "sum"),
            descontos=("valor_desconto", "sum"),
            vendas_liquidas=("vendas", "sum"),
            custo_vendas=("custo_venda", "sum"),
            lucro=("lucro", "sum")
        )
        .reset_index()
    )

    # =====================================================
    # 3. CALCULAR INDICADORES PERCENTUAIS
    # =====================================================

    resultado["margem_lucro"] = (
        resultado["lucro"]
        / resultado["vendas_liquidas"]
    ).where(
        resultado["vendas_liquidas"] != 0,
        0
    )

    resultado["percentual_desconto"] = (
        resultado["descontos"]
        / resultado["vendas_brutas"]
    ).where(
        resultado["vendas_brutas"] != 0,
        0
    )

    # =====================================================
    # 4. CALCULAR PARTICIPAÇÃO NAS VENDAS
    # =====================================================

    total_vendas = resultado["vendas_liquidas"].sum()

    resultado["participacao_vendas"] = (
        resultado["vendas_liquidas"] / total_vendas
        if total_vendas != 0 else 0
    )

    # =====================================================
    # 5. CALCULAR PREÇO MÉDIO UNITÁRIO
    # =====================================================

    resultado["preco_medio_unitario"] = (
        resultado["vendas_liquidas"]
        / resultado["quantidade_vendida"]
    ).where(
        resultado["quantidade_vendida"] != 0,
        0
    )

    # =====================================================
    # 6. CLASSIFICAR POR VENDAS
    # =====================================================

    resultado = resultado.sort_values(
        "vendas_liquidas",
        ascending=False
    ).reset_index(drop=True)

    resultado["ranking_vendas"] = (
        resultado.index + 1
    )

    return resultado
