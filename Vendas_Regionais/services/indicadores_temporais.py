
import pandas as pd


def calcular_indicadores_temporais(df):

    # =====================================================
    # 1. CÓPIA E PREPARAÇÃO DOS DADOS
    # =====================================================

    df = df.copy()

    df["data"] = pd.to_datetime(
        df["data"],
        errors="raise"
    )

    # Cria uma referência para o primeiro dia de cada mês.
    df["mes_referencia"] = (
        df["data"]
        .dt.to_period("M")
        .dt.to_timestamp()
    )

    # =====================================================
    # 2. AGRUPAMENTO MENSAL
    # =====================================================

    mensal = (
        df.groupby("mes_referencia")
        .agg(
            quantidade_vendida=("quantidade", "sum"),
            vendas_brutas=("vendas_brutas", "sum"),
            descontos=("valor_desconto", "sum"),
            vendas_liquidas=("vendas", "sum"),
            custo_vendas=("custo_venda", "sum"),
            lucro=("lucro", "sum"),
            total_registros=("id_linha", "count")
        )
        .reset_index()
        .sort_values("mes_referencia")
    )

    # =====================================================
    # 3. INDICADORES PERCENTUAIS
    # =====================================================

    mensal["margem_lucro"] = (
        mensal["lucro"]
        / mensal["vendas_liquidas"]
    ).where(
        mensal["vendas_liquidas"] != 0,
        0
    )

    mensal["percentual_desconto"] = (
        mensal["descontos"]
        / mensal["vendas_brutas"]
    ).where(
        mensal["vendas_brutas"] != 0,
        0
    )

    # =====================================================
    # 4. VARIAÇÃO DAS VENDAS MÊS A MÊS
    # =====================================================

    mensal["vendas_mes_anterior"] = (
        mensal["vendas_liquidas"].shift(1)
    )

    mensal["crescimento_vendas"] = (
        mensal["vendas_liquidas"]
        .pct_change(fill_method=None)
    )

    # Variação absoluta das vendas em relação ao mês anterior.
    mensal["variacao_vendas"] = (
        mensal["vendas_liquidas"]
        - mensal["vendas_mes_anterior"]
    )

    # =====================================================
    # 5. RETORNO
    # =====================================================

    return mensal
