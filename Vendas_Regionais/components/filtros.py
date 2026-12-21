
# ============================================================
# FILTROS DO DASHBOARD
# ============================================================

import pandas as pd


def aplicar_filtros(
    df,
    data_inicio=None,
    data_fim=None,
    paises=None,
    produtos=None,
    segmentos=None,
    faixas_desconto=None
):
    """
    Aplica filtros à base de vendas.

    Parâmetros:
        df: DataFrame com os dados de vendas.
        data_inicio: Data inicial do período.
        data_fim: Data final do período.
        paises: Lista de países selecionados.
        produtos: Lista de produtos selecionados.
        segmentos: Lista de segmentos selecionados.
        faixas_desconto: Lista de faixas de desconto selecionadas.

    Retorno:
        DataFrame contendo somente os registros filtrados.
    """

    # --------------------------------------------------------
    # 1. VERIFICAÇÃO DAS COLUNAS NECESSÁRIAS
    # --------------------------------------------------------

    colunas_obrigatorias = [
        "data",
        "pais",
        "produto",
        "segmento",
        "faixa_desconto"
    ]

    colunas_ausentes = [
        coluna
        for coluna in colunas_obrigatorias
        if coluna not in df.columns
    ]

    if colunas_ausentes:
        raise ValueError(
            f"Colunas necessárias não encontradas: {colunas_ausentes}"
        )

    # --------------------------------------------------------
    # 2. CÓPIA DA BASE
    # --------------------------------------------------------

    resultado = df.copy()

    # --------------------------------------------------------
    # 3. FILTRO POR DATA INICIAL
    # --------------------------------------------------------

    if data_inicio is not None:

        data_inicio = pd.to_datetime(data_inicio)

        resultado = resultado[
            resultado["data"] >= data_inicio
        ]

    # --------------------------------------------------------
    # 4. FILTRO POR DATA FINAL
    # --------------------------------------------------------

    if data_fim is not None:

        data_fim = pd.to_datetime(data_fim)

        resultado = resultado[
            resultado["data"] <= data_fim
        ]

    # --------------------------------------------------------
    # 5. VALIDAÇÃO DO INTERVALO
    # --------------------------------------------------------

    if (
        data_inicio is not None
        and data_fim is not None
        and data_inicio > data_fim
    ):
        raise ValueError(
            "A data inicial não pode ser maior que a data final."
        )

    # --------------------------------------------------------
    # 6. FILTRO POR PAÍS
    # --------------------------------------------------------

    if paises:

        resultado = resultado[
            resultado["pais"].isin(paises)
        ]

    # --------------------------------------------------------
    # 7. FILTRO POR PRODUTO
    # --------------------------------------------------------

    if produtos:

        resultado = resultado[
            resultado["produto"].isin(produtos)
        ]

    # --------------------------------------------------------
    # 8. FILTRO POR SEGMENTO
    # --------------------------------------------------------

    if segmentos:

        resultado = resultado[
            resultado["segmento"].isin(segmentos)
        ]

    # --------------------------------------------------------
    # 9. FILTRO POR FAIXA DE DESCONTO
    # --------------------------------------------------------

    if faixas_desconto:

        resultado = resultado[
            resultado["faixa_desconto"].isin(faixas_desconto)
        ]

    # --------------------------------------------------------
    # 10. RETORNO DOS DADOS FILTRADOS
    # --------------------------------------------------------

    return resultado.reset_index(drop=True)
