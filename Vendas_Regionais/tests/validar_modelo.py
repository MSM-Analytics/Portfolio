
import pandas as pd
from sqlalchemy import text
from config.database import engine

# =====================================================
# 1. VALIDAR RELACIONAMENTOS DA TABELA FATO
# =====================================================

consulta_relacionamentos = """
SELECT
    'sk_data' AS Relacionamento,
    COUNT_BIG(*) AS Total_Registros,
    SUM(CASE WHEN f.sk_data IS NULL THEN 1 ELSE 0 END) AS Chaves_Nulas,
    SUM(CASE
        WHEN f.sk_data IS NOT NULL AND d.sk_data IS NULL
        THEN 1 ELSE 0
    END) AS Chaves_Sem_Dimensao
FROM dw.fVendas f
LEFT JOIN dw.dCalendario d
    ON f.sk_data = d.sk_data

UNION ALL

SELECT
    'sk_desconto',
    COUNT_BIG(*),
    SUM(CASE WHEN f.sk_desconto IS NULL THEN 1 ELSE 0 END),
    SUM(CASE
        WHEN f.sk_desconto IS NOT NULL AND d.sk_desconto IS NULL
        THEN 1 ELSE 0
    END)
FROM dw.fVendas f
LEFT JOIN dw.dDesconto d
    ON f.sk_desconto = d.sk_desconto

UNION ALL

SELECT
    'sk_pais',
    COUNT_BIG(*),
    SUM(CASE WHEN f.sk_pais IS NULL THEN 1 ELSE 0 END),
    SUM(CASE
        WHEN f.sk_pais IS NOT NULL AND d.sk_pais IS NULL
        THEN 1 ELSE 0
    END)
FROM dw.fVendas f
LEFT JOIN dw.dPais d
    ON f.sk_pais = d.sk_pais

UNION ALL

SELECT
    'sk_produto',
    COUNT_BIG(*),
    SUM(CASE WHEN f.sk_produto IS NULL THEN 1 ELSE 0 END),
    SUM(CASE
        WHEN f.sk_produto IS NOT NULL AND d.sk_produto IS NULL
        THEN 1 ELSE 0
    END)
FROM dw.fVendas f
LEFT JOIN dw.dProduto d
    ON f.sk_produto = d.sk_produto

UNION ALL

SELECT
    'sk_segmento',
    COUNT_BIG(*),
    SUM(CASE WHEN f.sk_segmento IS NULL THEN 1 ELSE 0 END),
    SUM(CASE
        WHEN f.sk_segmento IS NOT NULL AND d.sk_segmento IS NULL
        THEN 1 ELSE 0
    END)
FROM dw.fVendas f
LEFT JOIN dw.dSegmento d
    ON f.sk_segmento = d.sk_segmento;
"""

# =====================================================
# 2. VERIFICAR CHAVES DUPLICADAS NAS DIMENSÕES
# =====================================================

consulta_duplicidades = """
SELECT 'dCalendario' AS Dimensao, COUNT(*) AS Grupos_Duplicados
FROM (
    SELECT sk_data
    FROM dw.dCalendario
    GROUP BY sk_data
    HAVING COUNT(*) > 1
) x

UNION ALL

SELECT 'dDesconto', COUNT(*)
FROM (
    SELECT sk_desconto
    FROM dw.dDesconto
    GROUP BY sk_desconto
    HAVING COUNT(*) > 1
) x

UNION ALL

SELECT 'dPais', COUNT(*)
FROM (
    SELECT sk_pais
    FROM dw.dPais
    GROUP BY sk_pais
    HAVING COUNT(*) > 1
) x

UNION ALL

SELECT 'dProduto', COUNT(*)
FROM (
    SELECT sk_produto
    FROM dw.dProduto
    GROUP BY sk_produto
    HAVING COUNT(*) > 1
) x

UNION ALL

SELECT 'dSegmento', COUNT(*)
FROM (
    SELECT sk_segmento
    FROM dw.dSegmento
    GROUP BY sk_segmento
    HAVING COUNT(*) > 1
) x;
"""

# =====================================================
# 3. RESUMO GERAL DA TABELA FATO
# =====================================================

consulta_resumo = """
SELECT
    COUNT(*) AS Total_Registros,
    SUM(quantidade) AS Quantidade_Vendida,
    SUM(vendas) AS Total_Vendas,
    SUM(vendas_brutas) AS Vendas_Brutas,
    SUM(desconto) AS Total_Descontos,
    SUM(custo_venda) AS Custo_Total,
    SUM(lucro) AS Lucro_Total,
    MIN(d.Data) AS Primeira_Data,
    MAX(d.Data) AS Ultima_Data

FROM dw.fVendas f

LEFT JOIN dw.dCalendario d
    ON f.sk_data = d.sk_data;
"""

# =====================================================
# 4. EXECUTAR AS VALIDAÇÕES
# =====================================================

try:

    with engine.connect() as conexao:

        print("\n========================================")
        print("VALIDAÇÃO DOS RELACIONAMENTOS")
        print("========================================")

        relacionamentos = pd.read_sql(
            text(consulta_relacionamentos),
            conexao
        )

        print(relacionamentos.to_string(index=False))

        print("\n========================================")
        print("VALIDAÇÃO DE DUPLICIDADES")
        print("========================================")

        duplicidades = pd.read_sql(
            text(consulta_duplicidades),
            conexao
        )

        print(duplicidades.to_string(index=False))

        print("\n========================================")
        print("RESUMO GERAL DAS VENDAS")
        print("========================================")

        resumo = pd.read_sql(
            text(consulta_resumo),
            conexao
        )

        print(resumo.to_string(index=False))

    print("\nVALIDAÇÃO CONCLUÍDA!")

except Exception as erro:

    print("\nERRO DURANTE A VALIDAÇÃO:")
    print(erro)
