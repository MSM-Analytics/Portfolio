
# ============================================================
# SERVIÇO DE ANÁLISE DO DASHBOARD
# ============================================================

from components.filtros import aplicar_filtros

from services.indicadores import calcular_indicadores_gerais

from services.indicadores_temporais import (
    calcular_indicadores_temporais
)

from services.indicadores_dimensao import (
    calcular_indicadores_dimensao
)


# ============================================================
# FUNÇÃO PRINCIPAL DE ANÁLISE
# ============================================================

def gerar_analise(
    df,
    data_inicio=None,
    data_fim=None,
    paises=None,
    produtos=None,
    segmentos=None,
    faixas_desconto=None
):

    # --------------------------------------------------------
    # 1. APLICAR FILTROS
    # --------------------------------------------------------

    df_filtrado = aplicar_filtros(
        df=df,
        data_inicio=data_inicio,
        data_fim=data_fim,
        paises=paises,
        produtos=produtos,
        segmentos=segmentos,
        faixas_desconto=faixas_desconto
    )

    # --------------------------------------------------------
    # 2. VERIFICAR SE EXISTEM REGISTROS
    # --------------------------------------------------------

    if df_filtrado.empty:

        raise ValueError(
            "Nenhum registro encontrado para os filtros informados."
        )

    # --------------------------------------------------------
    # 3. CALCULAR INDICADORES GERAIS
    # --------------------------------------------------------

    indicadores_gerais = calcular_indicadores_gerais(
        df_filtrado
    )

    # --------------------------------------------------------
    # 4. CALCULAR INDICADORES TEMPORAIS
    # --------------------------------------------------------

    indicadores_temporais = calcular_indicadores_temporais(
        df_filtrado
    )

    # --------------------------------------------------------
    # 5. CALCULAR INDICADORES POR DIMENSÃO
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
            calcular_indicadores_dimensao(
                df_filtrado,
                dimensao
            )
        )

    # --------------------------------------------------------
    # 6. CONSOLIDAR RESULTADOS
    # --------------------------------------------------------

    analise = {
        "dados": df_filtrado,
        "indicadores_gerais": indicadores_gerais,
        "indicadores_temporais": indicadores_temporais,
        "indicadores_dimensoes": indicadores_dimensoes
    }

    return analise
