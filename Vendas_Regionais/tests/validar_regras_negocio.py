
import numpy as np
import pandas as pd

from services.vendas import carregar_vendas
from services.tratamento import tratar_vendas


# ============================================================
# 1. EXTRAÇÃO E TRATAMENTO DOS DADOS
# ============================================================

df_original = carregar_vendas()

df, diagnostico = tratar_vendas(df_original)

print("\n" + "=" * 60)
print("VALIDAÇÃO DAS REGRAS DE NEGÓCIO")
print("=" * 60)

print(f"\nTotal de registros: {len(df)}")


# ============================================================
# 2. CÁLCULO DAS FÓRMULAS HIPOTÉTICAS
# ============================================================

# Fórmula 1: vendas brutas
df["vendas_brutas_calculadas"] = (
    df["quantidade"] * df["preco_venda"]
)

# Fórmula 2: custo das vendas
df["custo_calculado"] = (
    df["quantidade"] * df["custo_fabricacao"]
)

# Fórmula 3: vendas líquidas
df["vendas_calculadas"] = (
    df["vendas_brutas"] - df["valor_desconto"]
)

# Fórmula 4: lucro
df["lucro_calculado"] = (
    df["vendas"] - df["custo_venda"]
)


# ============================================================
# 3. INVESTIGAÇÃO DO CUSTO DAS VENDAS
# ============================================================

df["diferenca_custo"] = (
    df["custo_venda"] - df["custo_calculado"]
)

divergencias_custo = df.loc[
    ~np.isclose(
        df["custo_venda"],
        df["custo_calculado"],
        atol=0.01,
        rtol=0
    )
].copy()

print("\n" + "=" * 60)
print("INVESTIGAÇÃO: CUSTO DAS VENDAS")
print("=" * 60)

print(f"\nTotal de divergências: {len(divergencias_custo)}")

colunas_custo = [
    "id_linha",
    "quantidade",
    "custo_fabricacao",
    "custo_venda",
    "custo_calculado",
    "diferenca_custo"
]

print("\nPRIMEIROS 20 REGISTROS:")
print(
    divergencias_custo[colunas_custo]
    .head(20)
    .rename(columns={"diferenca_custo": "diferenca"})
    .to_string(index=False)
)

print("\nRESUMO DAS DIFERENÇAS:")
print(
    divergencias_custo["diferenca_custo"]
    .describe()
)


# ============================================================
# 4. INVESTIGAÇÃO DAS VENDAS LÍQUIDAS
# ============================================================

df["diferenca_vendas"] = (
    df["vendas"] - df["vendas_calculadas"]
)

divergencias_vendas = df.loc[
    ~np.isclose(
        df["vendas"],
        df["vendas_calculadas"],
        atol=0.01,
        rtol=0
    )
].copy()

print("\n" + "=" * 60)
print("INVESTIGAÇÃO: VENDAS LÍQUIDAS")
print("=" * 60)

print(f"\nTotal de divergências: {len(divergencias_vendas)}")

colunas_vendas = [
    "id_linha",
    "vendas_brutas",
    "valor_desconto",
    "vendas",
    "vendas_calculadas",
    "diferenca_vendas"
]

print("\nREGISTROS DIVERGENTES:")
print(
    divergencias_vendas[colunas_vendas]
    .rename(columns={"diferenca_vendas": "diferenca"})
    .to_string(index=False)
)


# ============================================================
# 5. CUSTOS UNITÁRIOS POR PRODUTO
# ============================================================

print("\n" + "=" * 60)
print("CUSTOS UNITÁRIOS POR PRODUTO")
print("=" * 60)

analise_produtos = (
    df.groupby("produto")
    .agg(
        Registros=("id_linha", "count"),
        Custo_Fabricacao_Min=("custo_fabricacao", "min"),
        Custo_Fabricacao_Max=("custo_fabricacao", "max"),
        Custo_Venda_Min=("custo_venda", "min"),
        Custo_Venda_Max=("custo_venda", "max")
    )
    .reset_index()
)

print(analise_produtos.to_string(index=False))


# ============================================================
# 6. DETALHAMENTO DE REGISTROS
# ============================================================

print("\n" + "=" * 60)
print("DETALHAMENTO DOS REGISTROS")
print("=" * 60)

ids_investigacao = [2, 40, 104, 235, 248]

colunas_detalhamento = [
    "id_linha",
    "produto",
    "quantidade",
    "custo_fabricacao",
    "preco_venda",
    "vendas_brutas",
    "valor_desconto",
    "vendas",
    "custo_venda",
    "lucro"
]

print(
    df.loc[
        df["id_linha"].isin(ids_investigacao),
        colunas_detalhamento
    ].to_string(index=False)
)


# ============================================================
# 7. INVESTIGAÇÃO DO COGS UNITÁRIO
# ============================================================

# COGS unitário = custo total das vendas / quantidade.
# Não representa necessariamente o custo de fabricação.

df["cogs_unitario"] = (
    df["custo_venda"] / df["quantidade"].replace(0, np.nan)
)

df["cogs_sobre_brutas"] = (
    df["custo_venda"] / df["vendas_brutas"].replace(0, np.nan)
)

df["cogs_sobre_liquidas"] = (
    df["custo_venda"] / df["vendas"].replace(0, np.nan)
)

df["fabricacao_sobre_venda"] = (
    df["custo_fabricacao"] / df["preco_venda"].replace(0, np.nan)
)

print("\n" + "=" * 60)
print("INVESTIGAÇÃO DO COGS")
print("=" * 60)

print(f"Total de registros: {len(df)}")


# ------------------------------------------------------------
# 7.1. ANÁLISE POR PRODUTO
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("ANÁLISE POR PRODUTO")
print("=" * 60)

analise_cogs_produto = (
    df.groupby("produto")
    .agg(
        Registros=("id_linha", "count"),
        Fabricacao_Min=("custo_fabricacao", "min"),
        Fabricacao_Max=("custo_fabricacao", "max"),
        Preco_Venda_Min=("preco_venda", "min"),
        Preco_Venda_Max=("preco_venda", "max"),
        COGS_Unit_Min=("cogs_unitario", "min"),
        COGS_Unit_Media=("cogs_unitario", "mean"),
        COGS_Unit_Mediana=("cogs_unitario", "median"),
        COGS_Unit_Max=("cogs_unitario", "max"),
        COGS_Unit_Valores=("cogs_unitario", "nunique")
    )
    .reset_index()
)

print(
    analise_cogs_produto.round(4).to_string(index=False)
)


# ------------------------------------------------------------
# 7.2. ANÁLISE POR PRODUTO E FAIXA DE DESCONTO
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("ANÁLISE POR PRODUTO E FAIXA DE DESCONTO")
print("=" * 60)

analise_faixa = (
    df.groupby(["produto", "faixa_desconto"])
    .agg(
        Registros=("id_linha", "count"),
        COGS_Unit_Medio=("cogs_unitario", "mean"),
        COGS_Sobre_Brutas=("cogs_sobre_brutas", "mean"),
        COGS_Sobre_Liquidas=("cogs_sobre_liquidas", "mean"),
        Fabricacao_Unit=("custo_fabricacao", "mean"),
        Preco_Venda_Unit=("preco_venda", "mean")
    )
    .reset_index()
)

print(
    analise_faixa.round(4).to_string(index=False)
)


# ------------------------------------------------------------
# 7.3. ESTATÍSTICAS DAS PROPORÇÕES
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("ESTATÍSTICAS DAS PROPORÇÕES")
print("=" * 60)

colunas_proporcoes = [
    "cogs_unitario",
    "cogs_sobre_brutas",
    "cogs_sobre_liquidas",
    "fabricacao_sobre_venda"
]

print(
    df[colunas_proporcoes]
    .describe()
    .round(4)
    .to_string()
)


# ------------------------------------------------------------
# 7.4. COMPARAÇÃO DE FÓRMULAS HIPOTÉTICAS
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("COMPARAÇÃO DE FÓRMULAS HIPOTÉTICAS")
print("=" * 60)

# Hipótese 1:
# Quantidade x custo de fabricação

hipotese_1 = (
    df["quantidade"] * df["custo_fabricacao"]
)

# Hipótese 2:
# Vendas brutas x proporção média do COGS sobre vendas brutas

proporcao_brutas_media = df["cogs_sobre_brutas"].mean()

hipotese_2 = (
    df["vendas_brutas"] * proporcao_brutas_media
)

# Hipótese 3:
# Vendas líquidas x proporção média do COGS sobre vendas líquidas

proporcao_liquidas_media = df["cogs_sobre_liquidas"].mean()

hipotese_3 = (
    df["vendas"] * proporcao_liquidas_media
)

hipoteses = {
    "HIPÓTESE 1 - QUANTIDADE x CUSTO DE FABRICAÇÃO": hipotese_1,
    "HIPÓTESE 2 - VENDAS BRUTAS x PROPORÇÃO MÉDIA": hipotese_2,
    "HIPÓTESE 3 - VENDAS LÍQUIDAS x PROPORÇÃO MÉDIA": hipotese_3
}

for nome, calculado in hipoteses.items():

    diferenca = (
        df["custo_venda"] - calculado
    ).abs()

    divergencias = (
        ~np.isclose(
            df["custo_venda"],
            calculado,
            atol=0.01,
            rtol=0
        )
    ).sum()

    print(f"\n{nome}")
    print(f"Divergências: {divergencias}")
    print(f"Diferença média absoluta: {diferenca.mean():,.2f}")
    print(f"Erro absoluto máximo: {diferenca.max():,.2f}")


# ------------------------------------------------------------
# 7.5. REGISTROS COM MAIORES CUSTOS UNITÁRIOS
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("REGISTROS COM MAIORES CUSTOS UNITÁRIOS")
print("=" * 60)

colunas_maiores = [
    "id_linha",
    "produto",
    "faixa_desconto",
    "quantidade",
    "custo_fabricacao",
    "preco_venda",
    "cogs_unitario",
    "custo_venda",
    "vendas_brutas",
    "vendas"
]

print(
    df.nlargest(15, "cogs_unitario")[colunas_maiores]
    .round(4)
    .to_string(index=False)
)


# ------------------------------------------------------------
# 7.6. REGISTROS COM MENORES CUSTOS UNITÁRIOS
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("REGISTROS COM MENORES CUSTOS UNITÁRIOS")
print("=" * 60)

print(
    df.nsmallest(15, "cogs_unitario")[colunas_maiores]
    .round(4)
    .to_string(index=False)
)


# ------------------------------------------------------------
# 7.7. RESUMO DA INVESTIGAÇÃO
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("RESUMO DA INVESTIGAÇÃO")
print("=" * 60)

print(f"COGS total: {df['custo_venda'].sum():,.2f}")

print(
    f"Custo unitário médio: "
    f"{df['cogs_unitario'].mean():.4f}"
)

print(
    f"Proporção média COGS / vendas brutas: "
    f"{proporcao_brutas_media:.2%}"
)

print(
    f"Proporção média COGS / vendas líquidas: "
    f"{proporcao_liquidas_media:.2%}"
)


# ============================================================
# 8. NOVA INVESTIGAÇÃO: PRODUTO x COGS UNITÁRIO
# ============================================================

print("\n" + "=" * 60)
print("CRUZAMENTO: PRODUTO x COGS UNITÁRIO")
print("=" * 60)

# Arredondamento para evitar diferenças residuais
# de ponto flutuante no agrupamento.

df["cogs_unitario_arredondado"] = (
    df["cogs_unitario"].round(4)
)

cruzamento_cogs = pd.crosstab(
    df["produto"],
    df["cogs_unitario_arredondado"]
)

print("\nQUANTIDADE DE REGISTROS POR PRODUTO E COGS UNITÁRIO:")
print(cruzamento_cogs.to_string())


# ------------------------------------------------------------
# 8.1. CONFERÊNCIA ENTRE COGS E FABRICAÇÃO
# ------------------------------------------------------------

df["cogs_corresponde_fabricacao"] = np.isclose(
    df["cogs_unitario"],
    df["custo_fabricacao"],
    atol=0.0001,
    rtol=0
)

print("\n" + "=" * 60)
print("CONFERÊNCIA DO CUSTO UNITÁRIO")
print("=" * 60)

resultado_correspondencia = (
    df["cogs_corresponde_fabricacao"]
    .value_counts()
    .rename(index={
        True: "COGS corresponde à fabricação",
        False: "COGS NÃO corresponde à fabricação"
    })
)

print(resultado_correspondencia.to_string())

total = len(df)

correspondentes = int(
    df["cogs_corresponde_fabricacao"].sum()
)

divergentes = total - correspondentes

print(f"\nTotal de registros: {total}")
print(f"Correspondências: {correspondentes}")
print(f"Divergências: {divergentes}")

if total > 0:
    print(
        "Percentual de correspondência: "
        f"{correspondentes / total:.2%}"
    )


# ------------------------------------------------------------
# 8.2. EXEMPLOS DE DIVERGÊNCIAS
# ------------------------------------------------------------

print("\n" + "=" * 60)
print("EXEMPLOS DE DIVERGÊNCIAS")
print("=" * 60)

colunas_conferencia = [
    "id_linha",
    "produto",
    "custo_fabricacao",
    "cogs_unitario",
    "custo_venda",
    "quantidade"
]

divergencias_correspondencia = df.loc[
    ~df["cogs_corresponde_fabricacao"],
    colunas_conferencia
]

print(
    divergencias_correspondencia
    .head(20)
    .round(4)
    .to_string(index=False)
)


# ============================================================
# 9. VALIDAÇÃO GERAL DAS REGRAS DE NEGÓCIO
# ============================================================

divergencias_brutas = (
    ~np.isclose(
        df["vendas_brutas"],
        df["vendas_brutas_calculadas"],
        atol=0.01,
        rtol=0
    )
).sum()

divergencias_custo_total = len(divergencias_custo)

divergencias_liquidas = len(divergencias_vendas)

divergencias_lucro = (
    ~np.isclose(
        df["lucro"],
        df["lucro_calculado"],
        atol=0.01,
        rtol=0
    )
).sum()

print("\n" + "=" * 60)
print("VALIDAÇÃO DAS REGRAS DE NEGÓCIO")
print("=" * 60)

print(f"\nTOTAL DE REGISTROS: {len(df)}")

print("\nDIVERGÊNCIAS ENCONTRADAS:")
print(f"Vendas brutas: {divergencias_brutas}")
print(f"Custo das vendas: {divergencias_custo_total}")
print(f"Vendas líquidas: {divergencias_liquidas}")
print(f"Lucro: {divergencias_lucro}")


# ============================================================
# 10. CONFERÊNCIA DOS TOTAIS FINANCEIROS
# ============================================================

print("\n" + "=" * 60)
print("CONFERÊNCIA DOS TOTAIS")
print("=" * 60)

print(f"Vendas brutas: {df['vendas_brutas'].sum():,.2f}")
print(f"Descontos: {df['valor_desconto'].sum():,.2f}")
print(f"Vendas líquidas: {df['vendas'].sum():,.2f}")
print(f"Custo das vendas: {df['custo_venda'].sum():,.2f}")
print(f"Lucro: {df['lucro'].sum():,.2f}")



# ============================================================
# 9. INVESTIGAÇÃO: PRODUTO REGISTRADO x PRODUTO DO COGS
# ============================================================

print("\n" + "=" * 60)
print("PRODUTO REGISTRADO x PRODUTO DO COGS")
print("=" * 60)

# Identifica o custo de fabricação de cada produto.
custos_produtos = (
    df.groupby("produto")["custo_fabricacao"]
    .nunique()
)

# Confirma se cada produto possui apenas um custo de fabricação.
if (custos_produtos > 1).any():
    raise ValueError(
        "Existem produtos com mais de um custo de fabricação."
    )

mapa_custos = (
    df.groupby("produto")["custo_fabricacao"]
    .first()
    .to_dict()
)

# Cria o mapa inverso:
# custo de fabricação -> produto correspondente.
mapa_custos_inverso = {
    custo: produto
    for produto, custo in mapa_custos.items()
}

# Identifica o produto associado ao COGS unitário.
df["produto_cogs"] = (
    df["cogs_unitario_arredondado"]
    .map(mapa_custos_inverso)
)

print("\nMAPEAMENTO DOS CUSTOS:")
for produto, custo in mapa_custos.items():
    print(f"{produto}: {custo}")

# Verifica se todos os custos unitários foram identificados.
custos_sem_mapeamento = (
    df.loc[df["produto_cogs"].isna(), "cogs_unitario_arredondado"]
    .unique()
)

print("\nCUSTOS UNITÁRIOS SEM PRODUTO CORRESPONDENTE:")
print(custos_sem_mapeamento)

# Matriz de associação entre produto registrado e produto do COGS.
print("\n" + "=" * 60)
print("MATRIZ DE ASSOCIAÇÃO")
print("=" * 60)

matriz_produtos = pd.crosstab(
    df["produto"],
    df["produto_cogs"],
    margins=True
)

print(matriz_produtos.to_string())

# Percentual de cada associação dentro do produto registrado.
print("\n" + "=" * 60)
print("PERCENTUAL DE ASSOCIAÇÃO POR PRODUTO")
print("=" * 60)

matriz_percentual = pd.crosstab(
    df["produto"],
    df["produto_cogs"],
    normalize="index"
) * 100

print(matriz_percentual.round(2).to_string())

# Verifica se o produto inferido pelo COGS é igual
# ao produto registrado na linha.
df["produto_cogs_corresponde"] = (
    df["produto"] == df["produto_cogs"]
)

print("\n" + "=" * 60)
print("RESUMO DAS ASSOCIAÇÕES")
print("=" * 60)

print(
    df["produto_cogs_corresponde"]
    .value_counts()
    .rename(index={
        True: "Produto corresponde",
        False: "Produto não corresponde"
    })
    .to_string()
)

# Detalhamento dos primeiros registros divergentes.
print("\n" + "=" * 60)
print("EXEMPLOS DE PRODUTOS DIVERGENTES")
print("=" * 60)

colunas_produto_cogs = [
    "id_linha",
    "data",
    "pais",
    "segmento",
    "produto",
    "produto_cogs",
    "quantidade",
    "custo_fabricacao",
    "cogs_unitario",
    "custo_venda"
]

print(
    df.loc[
        ~df["produto_cogs_corresponde"],
        colunas_produto_cogs
    ]
    .head(30)
    .to_string(index=False)
)



# ============================================================
# 11. RESULTADO FINAL
# ============================================================

print("\n" + "=" * 60)
print("RESULTADO FINAL")
print("=" * 60)

if (
    divergencias_brutas == 0
    and divergencias_custo_total == 0
    and divergencias_liquidas == 0
    and divergencias_lucro == 0
):
    print("TODAS AS REGRAS DE NEGÓCIO FORAM VALIDADAS.")
else:
    print("ATENÇÃO: FORAM ENCONTRADAS DIVERGÊNCIAS.")

print("\nVALIDAÇÃO CONCLUÍDA!")
