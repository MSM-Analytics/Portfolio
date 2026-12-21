
from services.vendas import carregar_vendas
from services.tratamento import tratar_vendas
from services.indicadores import calcular_indicadores_gerais


# =====================================================
# 1. EXTRAÇÃO DOS DADOS
# =====================================================

df = carregar_vendas()


# =====================================================
# 2. TRATAMENTO DOS DADOS
# =====================================================

df, diagnostico = tratar_vendas(df)


# =====================================================
# 3. CÁLCULO DOS INDICADORES
# =====================================================

indicadores = calcular_indicadores_gerais(df)


# =====================================================
# 4. EXIBIÇÃO DOS RESULTADOS
# =====================================================

print("\n" + "=" * 55)
print("INDICADORES GERAIS DE VENDAS")
print("=" * 55)

for indicador, valor in indicadores.items():

    if isinstance(valor, float):
        print(f"{indicador}: {valor:,.2f}")

    else:
        print(f"{indicador}: {valor}")


print("\n" + "=" * 55)
print("TESTE CONCLUÍDO")
print("=" * 55)
