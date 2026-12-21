
# ============================================================
# TESTE DE INTEGRAÇÃO ENTRE FILTROS E INDICADORES
# ============================================================

from services.dashboard import carregar_dashboard
from services.analise import gerar_analise


# ============================================================
# 1. CARREGAR BASE ORIGINAL
# ============================================================

dashboard = carregar_dashboard()

df = dashboard["dados"]


# ============================================================
# 2. EXECUTAR ANÁLISE SEM FILTROS
# ============================================================

print("\n" + "=" * 90)
print("TESTE 1 - ANÁLISE SEM FILTROS")
print("=" * 90)

resultado = gerar_analise(df)

gerais = resultado["indicadores_gerais"]

print(f"Registros: {len(resultado['dados'])}")
print(f"Vendas líquidas: R$ {gerais['vendas_liquidas']:,.2f}")
print(f"Lucro: R$ {gerais['lucro']:,.2f}")
print(f"Margem: {gerais['margem_lucro']:.2%}")


# ============================================================
# 3. EXECUTAR ANÁLISE POR PRODUTO
# ============================================================

print("\n" + "=" * 90)
print("TESTE 2 - ANÁLISE DO PRODUTO PASEO")
print("=" * 90)

resultado = gerar_analise(
    df,
    produtos=["Paseo"]
)

gerais = resultado["indicadores_gerais"]

print(f"Registros: {len(resultado['dados'])}")
print(f"Vendas líquidas: R$ {gerais['vendas_liquidas']:,.2f}")
print(f"Lucro: R$ {gerais['lucro']:,.2f}")
print(f"Margem: {gerais['margem_lucro']:.2%}")

print("\nVENDAS POR PAÍS:")

print(
    resultado["indicadores_dimensoes"]["pais"][
        ["pais", "vendas_liquidas", "participacao_vendas"]
    ].to_string(index=False)
)


# ============================================================
# 4. EXECUTAR ANÁLISE COMBINADA
# ============================================================

print("\n" + "=" * 90)
print("TESTE 3 - ANÁLISE COM FILTROS COMBINADOS")
print("=" * 90)

resultado = gerar_analise(
    df,
    data_inicio="2014-01-01",
    data_fim="2014-12-01",
    paises=["Canada", "France"],
    produtos=["Paseo", "VTT"],
    segmentos=["Government", "Enterprise"],
    faixas_desconto=["High", "Medium"]
)

gerais = resultado["indicadores_gerais"]

print(f"Registros: {len(resultado['dados'])}")
print(f"Vendas líquidas: R$ {gerais['vendas_liquidas']:,.2f}")
print(f"Lucro: R$ {gerais['lucro']:,.2f}")
print(f"Margem: {gerais['margem_lucro']:.2%}")

print("\nANÁLISE TEMPORAL:")

print(
    resultado["indicadores_temporais"][
        ["mes_referencia", "vendas_liquidas", "lucro"]
    ].to_string(index=False)
)


# ============================================================
# 5. VALIDAR CONSISTÊNCIA DOS RESULTADOS
# ============================================================

print("\n" + "=" * 90)
print("TESTE 4 - VALIDAÇÃO DOS INDICADORES")
print("=" * 90)

for dimensao, tabela in resultado["indicadores_dimensoes"].items():

    vendas_dimensao = tabela["vendas_liquidas"].sum()

    lucro_dimensao = tabela["lucro"].sum()

    assert round(vendas_dimensao, 2) == round(
        gerais["vendas_liquidas"], 2
    )

    assert round(lucro_dimensao, 2) == round(
        gerais["lucro"], 2
    )

    print(f"{dimensao}: OK")


# ============================================================
# 6. TESTAR FILTRO SEM RESULTADOS
# ============================================================

print("\n" + "=" * 90)
print("TESTE 5 - FILTRO SEM RESULTADOS")
print("=" * 90)

try:

    gerar_analise(
        df,
        produtos=["Produto inexistente"]
    )

except ValueError as erro:

    print(f"Erro identificado corretamente: {erro}")

else:

    raise AssertionError(
        "Era esperado um erro para filtros sem resultados."
    )


# ============================================================
# 7. RESULTADO FINAL
# ============================================================

print("\n" + "=" * 90)
print("TODOS OS TESTES DE INTEGRAÇÃO FORAM CONCLUÍDOS!")
print("=" * 90)
