
# ============================================================
# TESTE DOS FILTROS DO DASHBOARD
# ============================================================

import pandas as pd

from services.vendas import carregar_vendas
from services.tratamento import tratar_vendas
from components.filtros import aplicar_filtros


# ============================================================
# 1. CARREGAMENTO DA BASE
# ============================================================

df = carregar_vendas()

df, diagnostico = tratar_vendas(df)


# ============================================================
# 2. TESTE SEM FILTROS
# ============================================================

print("\n" + "=" * 80)
print("TESTE 1 - BASE SEM FILTROS")
print("=" * 80)

resultado = aplicar_filtros(df)

print(f"Registros: {len(resultado)}")
print(f"Vendas líquidas: R$ {resultado['vendas'].sum():,.2f}")

assert len(resultado) == len(df)

assert round(resultado["vendas"].sum(), 2) == round(
    df["vendas"].sum(), 2
)


# ============================================================
# 3. TESTE POR PRODUTO
# ============================================================

print("\n" + "=" * 80)
print("TESTE 2 - FILTRO POR PRODUTO")
print("=" * 80)

resultado = aplicar_filtros(
    df,
    produtos=["Paseo"]
)

print(f"Registros: {len(resultado)}")
print(f"Produtos encontrados: {resultado['produto'].unique()}")

print(f"Vendas líquidas: R$ {resultado['vendas'].sum():,.2f}")

assert not resultado.empty

assert resultado["produto"].eq("Paseo").all()


# ============================================================
# 4. TESTE POR PAÍS
# ============================================================

print("\n" + "=" * 80)
print("TESTE 3 - FILTRO POR PAÍS")
print("=" * 80)

resultado = aplicar_filtros(
    df,
    paises=["Canada"]
)

print(f"Registros: {len(resultado)}")
print(f"Países encontrados: {resultado['pais'].unique()}")

print(f"Vendas líquidas: R$ {resultado['vendas'].sum():,.2f}")

assert not resultado.empty

assert resultado["pais"].eq("Canada").all()


# ============================================================
# 5. TESTE POR PERÍODO
# ============================================================

print("\n" + "=" * 80)
print("TESTE 4 - FILTRO POR PERÍODO")
print("=" * 80)

resultado = aplicar_filtros(
    df,
    data_inicio="2014-01-01",
    data_fim="2014-06-01"
)

print(f"Registros: {len(resultado)}")
print(f"Data inicial: {resultado['data'].min()}")
print(f"Data final: {resultado['data'].max()}")

print(f"Vendas líquidas: R$ {resultado['vendas'].sum():,.2f}")

assert not resultado.empty

assert resultado["data"].min() >= pd.Timestamp("2014-01-01")

assert resultado["data"].max() <= pd.Timestamp("2014-06-01")


# ============================================================
# 6. TESTE DE MÚLTIPLOS FILTROS
# ============================================================

print("\n" + "=" * 80)
print("TESTE 5 - COMBINAÇÃO DE FILTROS")
print("=" * 80)

resultado = aplicar_filtros(
    df,
    data_inicio="2014-01-01",
    data_fim="2014-12-01",
    paises=["Canada", "France"],
    produtos=["Paseo", "VTT"],
    segmentos=["Government", "Enterprise"],
    faixas_desconto=["High", "Medium"]
)

print(f"Registros: {len(resultado)}")
print(f"Vendas líquidas: R$ {resultado['vendas'].sum():,.2f}")

assert (
    resultado["pais"].isin(["Canada", "France"]).all()
)

assert (
    resultado["produto"].isin(["Paseo", "VTT"]).all()
)

assert (
    resultado["segmento"].isin(["Government", "Enterprise"]).all()
)

assert (
    resultado["faixa_desconto"].isin(["High", "Medium"]).all()
)

assert resultado["data"].between(
    pd.Timestamp("2014-01-01"),
    pd.Timestamp("2014-12-01")
).all()


# ============================================================
# 7. TESTE DE INTERVALO INVÁLIDO
# ============================================================

print("\n" + "=" * 80)
print("TESTE 6 - VALIDAÇÃO DE DATAS")
print("=" * 80)

try:

    aplicar_filtros(
        df,
        data_inicio="2014-12-01",
        data_fim="2014-01-01"
    )

except ValueError as erro:

    print(f"Erro identificado corretamente: {erro}")

else:

    raise AssertionError(
        "O sistema deveria rejeitar um intervalo de datas inválido."
    )


# ============================================================
# 8. TESTE DE INTEGRIDADE DA BASE ORIGINAL
# ============================================================

assert len(df) == 700

assert round(df["vendas"].sum(), 2) == 118726350.29


# ============================================================
# 9. RESULTADO FINAL
# ============================================================

print("\n" + "=" * 80)
print("TODOS OS TESTES DOS FILTROS FORAM CONCLUÍDOS!")
print("=" * 80)
