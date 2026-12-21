
# ============================================================
# SERVIÇO CENTRAL DO DASHBOARD
# ============================================================

# 1. IMPORTAÇÃO DOS SERVIÇOS
from services.vendas import carregar_vendas
from services.tratamento import tratar_vendas

from services.indicadores import calcular_indicadores_gerais
from services.indicadores_temporais import calcular_indicadores_temporais
from services.indicadores_dimensao import calcular_indicadores_dimensao


# ============================================================
# 2. FUNÇÃO PRINCIPAL
# ============================================================

def carregar_dashboard():

    # --------------------------------------------------------
    # 2.1. EXTRAÇÃO DOS DADOS
    # --------------------------------------------------------

    df = carregar_vendas()

    # --------------------------------------------------------
    # 2.2. TRATAMENTO DOS DADOS
    # --------------------------------------------------------

    df, diagnostico = tratar_vendas(df)

    # --------------------------------------------------------
    # 2.3. INDICADORES GERAIS
    # --------------------------------------------------------

    indicadores_gerais = calcular_indicadores_gerais(df)

    # --------------------------------------------------------
    # 2.4. INDICADORES TEMPORAIS
    # --------------------------------------------------------

    indicadores_temporais = calcular_indicadores_temporais(df)

    # --------------------------------------------------------
    # 2.5. INDICADORES POR DIMENSÃO
    # --------------------------------------------------------

    dimensoes = [
        "produto",
        "pais",
        "segmento",
        "faixa_desconto"
    ]

    indicadores_dimensoes = {}

    for dimensao in dimensoes:

        indicadores_dimensoes[dimensao] = (
            calcular_indicadores_dimensao(df, dimensao)
        )

    # --------------------------------------------------------
    # 2.6. CONSOLIDAÇÃO DOS RESULTADOS
    # --------------------------------------------------------

    dashboard = {
        "dados": df,
        "diagnostico": diagnostico,
        "indicadores_gerais": indicadores_gerais,
        "indicadores_temporais": indicadores_temporais,
        "indicadores_dimensoes": indicadores_dimensoes
    }

    return dashboard
