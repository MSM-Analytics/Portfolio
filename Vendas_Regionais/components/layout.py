
# ============================================================
# COMPONENTES DE LAYOUT
# ============================================================

from pathlib import Path
import re

import streamlit as st


# ============================================================
# 1. DIRETÓRIO DOS ESTILOS
# ============================================================

DIRETORIO_ESTILOS = (
    Path(__file__).resolve().parent.parent
    / "assets"
    / "styles"
)


# ============================================================
# 2. CARREGAMENTO DOS CSS
# ============================================================

def carregar_estilos():

    arquivos_css = [
        "tokens.css",
        "grid.css",
        "components.css"
    ]

    estilos = ""

    for arquivo in arquivos_css:

        caminho = DIRETORIO_ESTILOS / arquivo

        if not caminho.exists():

            raise FileNotFoundError(
                f"Arquivo CSS não encontrado: {caminho}"
            )

        estilos += caminho.read_text(
            encoding="utf-8"
        ) + "\n"

    st.markdown(
        f"<style>{estilos}</style>",
        unsafe_allow_html=True
    )


# ============================================================
# 3. CRIAÇÃO DAS GRADES
# ============================================================

def criar_grade(nome):

    nome = re.sub(
        r"[^a-zA-Z0-9_-]",
        "_",
        nome
    )

    return st.container(
        key=f"layout_grid_{nome}"
    )


# ============================================================
# 4. ITENS DAS GRADES
# ============================================================

def item_grade(
    nome,
    desktop=3,
    tablet=4,
    celular=4
):

    nome = re.sub(
        r"[^a-zA-Z0-9_-]",
        "_",
        nome
    )

    if desktop not in [2, 3, 4, 6, 8, 9, 12]:

        raise ValueError(
            "Span desktop inválido."
        )

    if tablet not in [4, 8]:

        raise ValueError(
            "Span tablet inválido."
        )

    if celular not in [2, 4]:

        raise ValueError(
            "Span celular inválido."
        )

    chave = (
        f"grid_item_{nome}"
        f"_d{desktop}_t{tablet}_m{celular}"
    )

    return st.container(
        key=chave
    )


# ============================================================
# 5. CRIAÇÃO DOS CARDS
# ============================================================

def criar_card(nome):

    nome = re.sub(
        r"[^a-zA-Z0-9_-]",
        "_",
        nome
    )

    return st.container(
        key=f"card_{nome}"
    )
