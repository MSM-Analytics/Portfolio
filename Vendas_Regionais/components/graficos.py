
# ============================================================
# COMPONENTES DE GRÁFICOS - VENDAS REGIONAIS
# Design: Minimalista / Apple-inspired
# Versão: 2.1
# ============================================================

import pandas as pd
import plotly.express as px
import streamlit as st


# ============================================================
# 1. IDENTIDADE VISUAL
# ============================================================

COR_PRINCIPAL = "#0071E3"
COR_SECUNDARIA = "#2997FF"

COR_TEXTO = "#1D1D1F"
COR_TEXTO_SECUNDARIO = "#86868B"
COR_GRADE = "#E8E8ED"
COR_FUNDO = "rgba(0,0,0,0)"

CORES_PRODUTOS = [
    "#0071E3",
    "#2997FF",
    "#5EAAFF",
    "#8BC4FF",
    "#B5D8FF",
    "#D5D5DA"
]

NOMES_MESES = {
    1: "Jan", 2: "Fev", 3: "Mar",
    4: "Abr", 5: "Mai", 6: "Jun",
    7: "Jul", 8: "Ago", 9: "Set",
    10: "Out", 11: "Nov", 12: "Dez"
}

# Altura compacta para o dashboard executivo
ALTURA_GRAFICO = 350


# ============================================================
# 2. FUNÇÕES AUXILIARES
# ============================================================

def formatar_moeda_br(valor):
    """Formata um número como moeda brasileira."""

    return (
        f"R$ {valor:,.2f}"
        .replace(",", "X")
        .replace(".", ",")
        .replace("X", ".")
    )


def preparar_meses(df):
    """Prepara os rótulos mensais em português."""

    dados = df.copy()

    dados["mes_referencia"] = pd.to_datetime(
        dados["mes_referencia"]
    )

    dados = dados.sort_values(
        "mes_referencia"
    )

    dados["mes_label"] = dados["mes_referencia"].apply(
        lambda data: (
            f"{NOMES_MESES[data.month]}/{data.year}"
        )
    )

    return dados


def configurar_layout(figura, altura=ALTURA_GRAFICO):
    """Padroniza o layout visual dos gráficos."""

    figura.update_layout(
        height=altura,
        autosize=True,

        paper_bgcolor=COR_FUNDO,
        plot_bgcolor=COR_FUNDO,

        font=dict(
            family="Inter, Arial, sans-serif",
            size=12,
            color=COR_TEXTO
        ),

        margin=dict(
            l=15,
            r=15,
            t=25,
            b=55
        ),

        hoverlabel=dict(
            bgcolor="#FFFFFF",
            bordercolor=COR_GRADE,
            font=dict(
                family="Inter, Arial, sans-serif",
                size=12,
                color=COR_TEXTO
            )
        ),

        legend=dict(
            font=dict(
                size=11,
                color=COR_TEXTO_SECUNDARIO
            )
        )
    )

    return figura


def exibir_grafico(figura):
    """Exibe o gráfico responsivamente no Streamlit."""

    st.plotly_chart(
        figura,
        use_container_width=True,
        config={
            "responsive": True,
            "displayModeBar": False,
            "displaylogo": False
        }
    )


# ============================================================
# 3. EVOLUÇÃO MENSAL DAS VENDAS
# ============================================================

def grafico_evolucao_vendas(df):

    colunas = [
        "mes_referencia",
        "vendas_liquidas"
    ]

    if df.empty or not set(colunas).issubset(df.columns):

        st.warning(
            "Não há dados suficientes para exibir a evolução das vendas."
        )

        return

    dados = preparar_meses(df)

    dados["vendas_formatadas"] = dados[
        "vendas_liquidas"
    ].apply(formatar_moeda_br)

    figura = px.line(
        dados,
        x="mes_label",
        y="vendas_liquidas",
        markers=True
    )

    figura.update_traces(
        name="Vendas líquidas",

        line=dict(
            color=COR_PRINCIPAL,
            width=3
        ),

        marker=dict(
            size=8,
            color=COR_PRINCIPAL
        ),

        customdata=dados[["vendas_formatadas"]],

        hovertemplate=(
            "<b>%{x}</b><br>"
            "Vendas líquidas: %{customdata[0]}"
            "<extra></extra>"
        )
    )

    figura.update_xaxes(
        title=None,
        showgrid=False,
        tickangle=-45,
        tickfont=dict(size=10),
        automargin=True,

        categoryorder="array",
        categoryarray=dados["mes_label"].tolist()
    )

    figura.update_yaxes(
        title=None,
        tickprefix="R$ ",
        tickformat="~s",
        tickfont=dict(size=10),
        gridcolor=COR_GRADE,
        zeroline=False
    )

    figura = configurar_layout(figura)

    exibir_grafico(figura)


# ============================================================
# 4. EVOLUÇÃO MENSAL DO LUCRO
# ============================================================

def grafico_evolucao_lucro(df):

    colunas = [
        "mes_referencia",
        "lucro"
    ]

    if df.empty or not set(colunas).issubset(df.columns):

        st.warning(
            "Não há dados suficientes para exibir a evolução do lucro."
        )

        return

    dados = preparar_meses(df)

    dados["lucro_formatado"] = dados[
        "lucro"
    ].apply(formatar_moeda_br)

    figura = px.bar(
        dados,
        x="mes_label",
        y="lucro"
    )

    figura.update_traces(
        name="Lucro",

        marker_color=COR_SECUNDARIA,

        customdata=dados[["lucro_formatado"]],

        hovertemplate=(
            "<b>%{x}</b><br>"
            "Lucro: %{customdata[0]}"
            "<extra></extra>"
        )
    )

    figura.update_xaxes(
        title=None,
        showgrid=False,
        tickangle=-45,
        tickfont=dict(size=10),
        automargin=True,

        categoryorder="array",
        categoryarray=dados["mes_label"].tolist()
    )

    figura.update_yaxes(
        title=None,
        tickprefix="R$ ",
        tickformat="~s",
        tickfont=dict(size=10),
        gridcolor=COR_GRADE,
        zeroline=True,
        zerolinecolor=COR_TEXTO_SECUNDARIO
    )

    figura = configurar_layout(figura)

    exibir_grafico(figura)


# ============================================================
# 5. PARTICIPAÇÃO DOS PRODUTOS NAS VENDAS
# ============================================================

def grafico_participacao_produtos(df):

    colunas = [
        "produto",
        "vendas_liquidas",
        "participacao_vendas"
    ]

    if df.empty or not set(colunas).issubset(df.columns):

        st.warning(
            "Não há dados suficientes para exibir a participação dos produtos."
        )

        return

    dados = df[colunas].copy()

    dados = dados.sort_values(
        "vendas_liquidas",
        ascending=False
    )

    dados["vendas_formatadas"] = dados[
        "vendas_liquidas"
    ].apply(formatar_moeda_br)

    figura = px.pie(
        dados,
        names="produto",
        values="vendas_liquidas",
        hole=0.58,
        color_discrete_sequence=CORES_PRODUTOS
    )

    figura.update_traces(
        textposition="inside",
        textinfo="percent",

        textfont=dict(
            size=12,
            color="#FFFFFF"
        ),

        customdata=dados[["vendas_formatadas"]],

        hovertemplate=(
            "<b>%{label}</b><br>"
            "Vendas: %{customdata[0]}<br>"
            "Participação: %{percent}"
            "<extra></extra>"
        ),

        marker=dict(
            line=dict(
                color="#FFFFFF",
                width=2
            )
        )
    )

    figura = configurar_layout(
        figura,
        altura=ALTURA_GRAFICO
    )

    figura.update_layout(
        showlegend=True,

        legend=dict(
            orientation="h",
            yanchor="top",
            y=-0.12,
            xanchor="center",
            x=0.5,
            font=dict(size=10)
        ),

        margin=dict(
            l=15,
            r=15,
            t=20,
            b=65
        )
    )

    exibir_grafico(figura)
