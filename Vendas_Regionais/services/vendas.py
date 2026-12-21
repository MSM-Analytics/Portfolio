
# ============================================================
# SERVIÇO DE EXTRAÇÃO DE VENDAS
# ============================================================

import pandas as pd

from sqlalchemy import text

from config.database import engine
from data.queries import QUERY_VENDAS


def carregar_vendas():

    """
    Executa a consulta SQL e retorna os dados
    em um DataFrame do Pandas.
    """

    with engine.connect() as conexao:

        df = pd.read_sql(
            text(QUERY_VENDAS),
            conexao
        )

    return df
