
# ============================================================
# TESTE DA CAMADA CENTRAL DO DASHBOARD
# ============================================================

from services.dashboard import carregar_dashboard


# ============================================================
# 1. CARREGAMENTO
# ============================================================

dashboard = carregar_dashboard()

df = dashboard["dados"]

gerais = dashboard["indicadores_gerais"]

temporal = dashboard["indicadores_temporais"]

dimensoes = dashboard["indicadores_dimensoes"]


# ============================================================
# 2. TESTE DOS DADOS
# ============================================================

print("\n" + "=" * 70)
print("VALIDAÇÃO DOS DADOS")
print("=" * 70)

print(f"Total de registros: {len(df)}")
print(f"Total de colunas: {len(df.columns)}")


# ============================================================
# 3. TESTE DOS INDICADORES GERAIS
# ============================================================

print("\n" + "=" * 70)
print("INDICADORES GERAIS")
print("=" * 70)

print(f"Vendas líquidas: R$ {gerais['vendas_liquidas']:,.2f}")
print(f"Lucro: R$ {gerais['lucro']:,.2f}")
print(f"Quantidade: {gerais['quantidade_vendida']:,.0f}")
print(f"Margem de lucro: {gerais['margem_lucro']:.2%}")


# ============================================================
# 4. TESTE DOS INDICADORES TEMPORAIS
# ============================================================

print("\n" + "=" * 70)
print("INDICADORES TEMPORAIS")
print("=" * 70)

print(f"Total de meses: {len(temporal)}")

print(
    f"Vendas mensais consolidadas: "
    f"R$ {temporal['vendas_liquidas'].sum():,.2f}"
)

print(
    f"Lucro mensal consolidado: "
    f"R$ {temporal['lucro'].sum():,.2f}"
)


# ============================================================
# 5. TESTE DOS INDICADORES POR DIMENSÃO
# ============================================================

print("\n" + "=" * 70)
print("INDICADORES POR DIMENSÃO")
print("=" * 70)

for dimensao, resultado in dimensoes.items():

    print(f"\nDimensão: {dimensao}")

    print(f"Total de grupos: {len(resultado)}")

    print(
        f"Vendas consolidadas: "
        f"R$ {resultado['vendas_liquidas'].sum():,.2f}"
    )


# ============================================================
# 6. VALIDAÇÕES AUTOMÁTICAS
# ============================================================

assert len(df) == 700

assert gerais["total_registros"] == 700

assert round(gerais["vendas_liquidas"], 2) == 118726350.29

assert round(gerais["lucro"], 2) == 16893702.29

assert len(temporal) == 16

assert round(temporal["vendas_liquidas"].sum(), 2) == 118726350.29

assert len(dimensoes["produto"]) == 6

assert len(dimensoes["pais"]) == 5

assert len(dimensoes["segmento"]) == 5

assert len(dimensoes["faixa_desconto"]) == 4

for resultado in dimensoes.values():

    assert round(resultado["vendas_liquidas"].sum(), 2) == 118726350.29

    assert round(resultado["lucro"].sum(), 2) == 16893702.29


print("\n" + "=" * 70)
print("TODAS AS VALIDAÇÕES FORAM CONCLUÍDAS COM SUCESSO!")
print("=" * 70)
