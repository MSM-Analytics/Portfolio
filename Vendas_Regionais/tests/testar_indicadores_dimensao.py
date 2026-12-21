
from services.vendas import carregar_vendas
from services.tratamento import tratar_vendas
from services.indicadores_dimensao import calcular_indicadores_dimensao


# =====================================================
# 1. EXTRAÇÃO E TRATAMENTO
# =====================================================

df = carregar_vendas()

df, diagnostico = tratar_vendas(df)


# =====================================================
# 2. DIMENSÕES PARA ANÁLISE
# =====================================================

dimensoes = [
    "produto",
    "pais",
    "segmento",
    "faixa_desconto"
]


# =====================================================
# 3. EXECUTAR ANÁLISES
# =====================================================

for dimensao in dimensoes:

    resultado = calcular_indicadores_dimensao(
        df,
        dimensao
    )

    print("\n" + "=" * 110)
    print(f"ANÁLISE POR {dimensao.upper()}")
    print("=" * 110)

    colunas = [
        dimensao,
        "total_registros",
        "quantidade_vendida",
        "vendas_liquidas",
        "descontos",
        "lucro",
        "margem_lucro",
        "participacao_vendas",
        "preco_medio_unitario",
        "ranking_vendas"
    ]

    print(
        resultado[colunas].to_string(
            index=False,
            formatters={
                "vendas_liquidas": lambda x: f"{x:,.2f}",
                "descontos": lambda x: f"{x:,.2f}",
                "lucro": lambda x: f"{x:,.2f}",
                "margem_lucro": lambda x: f"{x:.2%}",
                "participacao_vendas": lambda x: f"{x:.2%}",
                "preco_medio_unitario": lambda x: f"{x:,.2f}"
            }
        )
    )

    # =================================================
    # 4. CONFERÊNCIA DOS TOTAIS POR DIMENSÃO
    # =================================================

    print("\nCONFERÊNCIA:")

    print(
        f"Vendas líquidas: "
        f"{resultado['vendas_liquidas'].sum():,.2f}"
    )

    print(
        f"Lucro: "
        f"{resultado['lucro'].sum():,.2f}"
    )

    print(
        f"Quantidade: "
        f"{resultado['quantidade_vendida'].sum():,.0f}"
    )


print("\n" + "=" * 110)
print("TESTES DE INDICADORES POR DIMENSÃO CONCLUÍDOS!")
print("=" * 110)
