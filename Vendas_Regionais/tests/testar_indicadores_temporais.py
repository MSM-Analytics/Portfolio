
import pandas as pd
from services.vendas import carregar_vendas
from services.tratamento import tratar_vendas
from services.indicadores_temporais import calcular_indicadores_temporais


# =====================================================
# 1. EXTRAÇÃO
# =====================================================

df = carregar_vendas()


# =====================================================
# 2. TRATAMENTO
# =====================================================

df, diagnostico = tratar_vendas(df)


# =====================================================
# 3. CÁLCULO DOS INDICADORES TEMPORAIS
# =====================================================

mensal = calcular_indicadores_temporais(df)


# =====================================================
# 4. EXIBIÇÃO DOS RESULTADOS
# =====================================================

print("\n" + "=" * 90)
print("INDICADORES TEMPORAIS - VENDAS REGIONAIS")
print("=" * 90)

colunas = [
    "mes_referencia",
    "total_registros",
    "quantidade_vendida",
    "vendas_brutas",
    "descontos",
    "vendas_liquidas",
    "custo_vendas",
    "lucro",
    "margem_lucro",
    "crescimento_vendas",
    "variacao_vendas"
]

print(
    mensal[colunas].to_string(
        index=False,
        formatters={
            "mes_referencia": lambda x: x.strftime("%m/%Y"),
            "vendas_brutas": lambda x: f"{x:,.2f}",
            "descontos": lambda x: f"{x:,.2f}",
            "vendas_liquidas": lambda x: f"{x:,.2f}",
            "custo_vendas": lambda x: f"{x:,.2f}",
            "lucro": lambda x: f"{x:,.2f}",
            "margem_lucro": lambda x: f"{x:.2%}",
            "crescimento_vendas": lambda x: (
                f"{x:.2%}" if pd.notna(x) else "N/A"
            ),
            "variacao_vendas": lambda x: (
                f"{x:,.2f}" if pd.notna(x) else "N/A"
            )
        }
    )
)


# =====================================================
# 5. CONFERÊNCIA DOS TOTAIS
# =====================================================

print("\n" + "=" * 90)
print("CONFERÊNCIA DOS TOTAIS")
print("=" * 90)

print(f"Registros mensais: {len(mensal)}")
print(f"Vendas líquidas: {mensal['vendas_liquidas'].sum():,.2f}")
print(f"Lucro: {mensal['lucro'].sum():,.2f}")
print(f"Quantidade: {mensal['quantidade_vendida'].sum():,.0f}")


# =====================================================
# 6. RESULTADO
# =====================================================

print("\nTESTE CONCLUÍDO!")
