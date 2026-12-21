
# ============================================================
# APLICAÇÃO PRINCIPAL - VENDAS REGIONAIS
# ============================================================

import pandas as pd
import streamlit as st

from services.dashboard import carregar_dashboard
from services.analise import gerar_analise

from components.layout import (
    carregar_estilos,
    criar_grade,
    item_grade,
    criar_card
)

from components.graficos import (
    grafico_evolucao_vendas,
    grafico_evolucao_lucro,
    grafico_participacao_produtos
)


# ============================================================
# 1. CONFIGURAÇÕES
# ============================================================

st.set_page_config(
    page_title="Dashboard - Vendas Regionais",
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="collapsed"
)

carregar_estilos()


# ============================================================
# 2. CARREGAMENTO DOS DADOS
# ============================================================

@st.cache_data(
    ttl=3600,
    show_spinner="Carregando dados..."
)
def obter_dashboard():
    return carregar_dashboard()


try:
    dashboard = obter_dashboard()

except Exception as erro:
    st.error(f"Não foi possível carregar os dados: {erro}")
    st.stop()


# ============================================================
# 3. BASE DE DADOS
# ============================================================

dados_base = dashboard["dados"].copy()

dados_base["data"] = pd.to_datetime(
    dados_base["data"]
)

data_minima = dados_base["data"].min().date()
data_maxima = dados_base["data"].max().date()


# ============================================================
# 4. INICIALIZAÇÃO DOS FILTROS
# ============================================================

# Cada filtro possui duas instâncias:
# - principal: exibida no desktop;
# - sidebar: exibida no tablet e mobile.
#
# Os valores são sincronizados por callbacks.

FILTROS = {
    "periodo": {
        "principal": "filtro_periodo_principal",
        "sidebar": "filtro_periodo_sidebar"
    },
    "paises": {
        "principal": "filtro_paises_principal",
        "sidebar": "filtro_paises_sidebar"
    },
    "produtos": {
        "principal": "filtro_produtos_principal",
        "sidebar": "filtro_produtos_sidebar"
    },
    "segmentos": {
        "principal": "filtro_segmentos_principal",
        "sidebar": "filtro_segmentos_sidebar"
    },
    "descontos": {
        "principal": "filtro_descontos_principal",
        "sidebar": "filtro_descontos_sidebar"
    }
}


# Valores iniciais

valores_iniciais = {
    "periodo": (data_minima, data_maxima),
    "paises": [],
    "produtos": [],
    "segmentos": [],
    "descontos": []
}


for nome, configuracao in FILTROS.items():

    for local in ("principal", "sidebar"):

        chave = configuracao[local]

        st.session_state.setdefault(
            chave,
            valores_iniciais[nome]
        )


# ============================================================
# 5. SINCRONIZAÇÃO DOS FILTROS
# ============================================================

def sincronizar_filtro(chave_origem, chave_destino):

    st.session_state[chave_destino] = (
        st.session_state[chave_origem]
    )


# ============================================================
# 6. OPÇÕES DOS FILTROS
# ============================================================

opcoes_paises = sorted(
    dados_base["pais"].dropna().unique().tolist()
)

opcoes_produtos = sorted(
    dados_base["produto"].dropna().unique().tolist()
)

opcoes_segmentos = sorted(
    dados_base["segmento"].dropna().unique().tolist()
)

opcoes_descontos = sorted(
    dados_base["faixa_desconto"].dropna().unique().tolist()
)


# ============================================================
# 7. FUNÇÃO DE CONSTRUÇÃO DOS FILTROS
# ============================================================

def construir_filtros(container, local):

    chaves = {
        nome: configuracao[local]
        for nome, configuracao in FILTROS.items()
    }

    outro_local = (
        "sidebar" if local == "principal"
        else "principal"
    )

    chaves_destino = {
        nome: FILTROS[nome][outro_local]
        for nome in FILTROS
    }

    with container:

        if local == "sidebar":

            st.subheader("FILTROS")
            st.caption("Refine os dados apresentados")
            st.divider()

            # PERÍODO

            st.date_input(
                "Período",
                min_value=data_minima,
                max_value=data_maxima,
                format="DD/MM/YYYY",
                key=chaves["periodo"],
                on_change=sincronizar_filtro,
                args=(
                    chaves["periodo"],
                    chaves_destino["periodo"]
                )
            )

            # PAÍSES

            st.multiselect(
                "Países",
                options=opcoes_paises,
                placeholder="Todos os países",
                key=chaves["paises"],
                on_change=sincronizar_filtro,
                args=(
                    chaves["paises"],
                    chaves_destino["paises"]
                )
            )

            # PRODUTOS

            st.multiselect(
                "Produtos",
                options=opcoes_produtos,
                placeholder="Todos os produtos",
                key=chaves["produtos"],
                on_change=sincronizar_filtro,
                args=(
                    chaves["produtos"],
                    chaves_destino["produtos"]
                )
            )

            # SEGMENTOS

            st.multiselect(
                "Segmentos",
                options=opcoes_segmentos,
                placeholder="Todos os segmentos",
                key=chaves["segmentos"],
                on_change=sincronizar_filtro,
                args=(
                    chaves["segmentos"],
                    chaves_destino["segmentos"]
                )
            )

            # FAIXAS DE DESCONTO

            st.multiselect(
                "Faixas de desconto",
                options=opcoes_descontos,
                placeholder="Todas as faixas",
                key=chaves["descontos"],
                on_change=sincronizar_filtro,
                args=(
                    chaves["descontos"],
                    chaves_destino["descontos"]
                )
            )

        else:

            with criar_grade("filtros"):

                # PERÍODO

                with item_grade(
                    "filtro_periodo",
                    desktop=3,
                    tablet=8,
                    celular=4
                ):

                    st.date_input(
                        "Período",
                        min_value=data_minima,
                        max_value=data_maxima,
                        format="DD/MM/YYYY",
                        label_visibility="collapsed",
                        key=chaves["periodo"],
                        on_change=sincronizar_filtro,
                        args=(
                            chaves["periodo"],
                            chaves_destino["periodo"]
                        )
                    )

                # PAÍSES

                with item_grade(
                    "filtro_paises",
                    desktop=2,
                    tablet=4,
                    celular=4
                ):

                    st.multiselect(
                        "Países",
                        options=opcoes_paises,
                        placeholder="Países",
                        label_visibility="collapsed",
                        key=chaves["paises"],
                        on_change=sincronizar_filtro,
                        args=(
                            chaves["paises"],
                            chaves_destino["paises"]
                        )
                    )

                # PRODUTOS

                with item_grade(
                    "filtro_produtos",
                    desktop=2,
                    tablet=4,
                    celular=4
                ):

                    st.multiselect(
                        "Produtos",
                        options=opcoes_produtos,
                        placeholder="Produtos",
                        label_visibility="collapsed",
                        key=chaves["produtos"],
                        on_change=sincronizar_filtro,
                        args=(
                            chaves["produtos"],
                            chaves_destino["produtos"]
                        )
                    )

                # SEGMENTOS

                with item_grade(
                    "filtro_segmentos",
                    desktop=2,
                    tablet=4,
                    celular=4
                ):

                    st.multiselect(
                        "Segmentos",
                        options=opcoes_segmentos,
                        placeholder="Segmentos",
                        label_visibility="collapsed",
                        key=chaves["segmentos"],
                        on_change=sincronizar_filtro,
                        args=(
                            chaves["segmentos"],
                            chaves_destino["segmentos"]
                        )
                    )

                # FAIXAS DE DESCONTO

                with item_grade(
                    "filtro_descontos",
                    desktop=2,
                    tablet=4,
                    celular=4
                ):

                    st.multiselect(
                        "Faixas de desconto",
                        options=opcoes_descontos,
                        placeholder="Descontos",
                        label_visibility="collapsed",
                        key=chaves["descontos"],
                        on_change=sincronizar_filtro,
                        args=(
                            chaves["descontos"],
                            chaves_destino["descontos"]
                        )
                    )


# ============================================================
# 8. NAVEGAÇÃO LATERAL
# ============================================================

with st.sidebar:

    st.title("VENDAS REGIONAIS")

    st.caption(
        "Business Intelligence | Análise de desempenho"
    )

    st.divider()

    st.subheader("NAVEGAÇÃO")

    st.page_link(
        "app.py",
        label="Visão Geral",
        icon="🏠"
    )

    st.page_link(
        "pages/01_Visao_Geral.py",
        label="Indicadores Gerais",
        icon="📊"
    )

    st.page_link(
        "pages/02_Analise_Temporal.py",
        label="Análise Temporal",
        icon="📅"
    )

    st.page_link(
        "pages/03_Analise_Produtos.py",
        label="Produtos",
        icon="📦"
    )

    st.page_link(
        "pages/04_Analise_Paises.py",
        label="Países",
        icon="🌎"
    )

    st.page_link(
        "pages/05_Analise_Segmentos.py",
        label="Segmentos",
        icon="👥"
    )

    st.divider()

    construir_filtros(
        st.container(key="filtros_sidebar"),
        "sidebar"
    )


# ============================================================
# 9. TÍTULO DA PÁGINA
# ============================================================

with st.container(key="titulo_pagina"):

    st.title("Dashboard de Vendas Regionais")


# ============================================================
# 10. FILTROS NA ÁREA PRINCIPAL
# ============================================================

construir_filtros(
    st.container(key="filtros_principal"),
    "principal"
)


# ============================================================
# 11. TRATAMENTO DO PERÍODO
# ============================================================

periodo = st.session_state["filtro_periodo_principal"]

if isinstance(periodo, (tuple, list)):

    if len(periodo) == 2:
        data_inicio, data_fim = periodo

    elif len(periodo) == 1:
        data_inicio = periodo[0]
        data_fim = periodo[0]

    else:
        data_inicio = data_minima
        data_fim = data_maxima

else:
    data_inicio = periodo
    data_fim = periodo


paises = st.session_state["filtro_paises_principal"]
produtos = st.session_state["filtro_produtos_principal"]
segmentos = st.session_state["filtro_segmentos_principal"]
faixas_desconto = st.session_state["filtro_descontos_principal"]


# ============================================================
# 12. PROCESSAMENTO DA ANÁLISE
# ============================================================

try:

    analise = gerar_analise(
        dados_base,
        data_inicio=data_inicio,
        data_fim=data_fim,
        paises=paises,
        produtos=produtos,
        segmentos=segmentos,
        faixas_desconto=faixas_desconto
    )

except ValueError as erro:

    st.warning(
        f"Nenhum registro encontrado para os filtros selecionados. {erro}"
    )

    st.stop()

except Exception as erro:

    st.error(
        f"Não foi possível processar a análise: {erro}"
    )

    st.stop()


# ============================================================
# 13. RESULTADOS DA ANÁLISE
# ============================================================

dados_filtrados = analise["dados"]

indicadores = analise["indicadores_gerais"]

dados_temporais = analise["indicadores_temporais"]

dados_produtos = analise["indicadores_dimensoes"]["produto"]


# ============================================================
# 14. INDICADORES GERAIS
# ============================================================

total_registros = len(dados_filtrados)

vendas_liquidas = indicadores["vendas_liquidas"]

lucro = indicadores["lucro"]

margem_lucro = (
    lucro / vendas_liquidas * 100
    if vendas_liquidas != 0
    else 0
)


# ============================================================
# 15. GRID DOS CARDS
# ============================================================

with criar_grade("teste_indicadores"):

    # REGISTROS

    with item_grade(
        "registros",
        desktop=3,
        tablet=4,
        celular=4
    ):

        with criar_card("registros"):

            st.metric(
                label="Registros",
                value=f"{total_registros:,}".replace(",", ".")
            )


    # VENDAS LÍQUIDAS

    with item_grade(
        "vendas",
        desktop=3,
        tablet=4,
        celular=4
    ):

        with criar_card("vendas"):

            st.metric(
                label="Vendas líquidas",
                value=f"R$ {vendas_liquidas:,.2f}"
                .replace(",", "X")
                .replace(".", ",")
                .replace("X", ".")
            )


    # LUCRO

    with item_grade(
        "lucro",
        desktop=3,
        tablet=4,
        celular=4
    ):

        with criar_card("lucro"):

            st.metric(
                label="Lucro",
                value=f"R$ {lucro:,.2f}"
                .replace(",", "X")
                .replace(".", ",")
                .replace("X", ".")
            )


    # MARGEM DE LUCRO

    with item_grade(
        "margem",
        desktop=3,
        tablet=4,
        celular=4
    ):

        with criar_card("margem"):

            st.metric(
                label="Margem de lucro",
                value=f"{margem_lucro:.2f}%".replace(".", ",")
            )


# ============================================================
# 16. GRID DOS GRÁFICOS
# ============================================================

with criar_grade("graficos_gerais"):

    # EVOLUÇÃO DAS VENDAS

    with item_grade(
        "grafico_vendas",
        desktop=4,
        tablet=4,
        celular=4
    ):

        with criar_card("grafico_vendas"):

            st.markdown(
                "**Evolução das vendas líquidas**"
            )

            grafico_evolucao_vendas(
                dados_temporais
            )


    # EVOLUÇÃO DO LUCRO

    with item_grade(
        "grafico_lucro",
        desktop=4,
        tablet=4,
        celular=4
    ):

        with criar_card("grafico_lucro"):

            st.markdown(
                "**Evolução do lucro**"
            )

            grafico_evolucao_lucro(
                dados_temporais
            )


    # PARTICIPAÇÃO DOS PRODUTOS

    with item_grade(
        "grafico_produtos",
        desktop=4,
        tablet=4,
        celular=4
    ):

        with criar_card("grafico_produtos"):

            st.markdown(
                "**Participação dos produtos**"
            )

            grafico_participacao_produtos(
                dados_produtos
            )
