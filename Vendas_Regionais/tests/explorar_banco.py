
import pandas as pd
from sqlalchemy import text
from config.database import engine

# =====================================================
# 1. IDENTIFICAR SCHEMAS E TABELAS
# =====================================================

consulta_tabelas = """
SELECT
    s.name AS Schema_Name,
    t.name AS Table_Name,
    SUM(p.rows) AS Total_Rows
FROM sys.tables t

INNER JOIN sys.schemas s
    ON t.schema_id = s.schema_id

LEFT JOIN sys.partitions p
    ON t.object_id = p.object_id
    AND p.index_id IN (0, 1)

GROUP BY
    s.name,
    t.name

ORDER BY
    s.name,
    t.name;
"""

# =====================================================
# 2. IDENTIFICAR COLUNAS E TIPOS DE DADOS
# =====================================================

consulta_colunas = """
SELECT
    s.name AS Schema_Name,
    t.name AS Table_Name,
    c.column_id AS Column_Order,
    c.name AS Column_Name,
    ty.name AS Data_Type,
    c.max_length AS Max_Length,
    c.is_nullable AS Is_Nullable

FROM sys.tables t

INNER JOIN sys.schemas s
    ON t.schema_id = s.schema_id

INNER JOIN sys.columns c
    ON t.object_id = c.object_id

INNER JOIN sys.types ty
    ON c.user_type_id = ty.user_type_id

ORDER BY
    s.name,
    t.name,
    c.column_id;
"""

# =====================================================
# 3. EXECUTAR AS CONSULTAS
# =====================================================

try:

    with engine.connect() as conexao:

        tabelas = pd.read_sql(
            text(consulta_tabelas),
            conexao
        )

        colunas = pd.read_sql(
            text(consulta_colunas),
            conexao
        )

    # =================================================
    # 4. APRESENTAR RESULTADOS
    # =================================================

    print("\n========================================")
    print("SCHEMAS E TABELAS DO BANCO")
    print("========================================")

    print(tabelas.to_string(index=False))

    print("\n========================================")
    print("ESTRUTURA DAS COLUNAS")
    print("========================================")

    print(colunas.to_string(index=False))

    print("\nEXPLORAÇÃO CONCLUÍDA COM SUCESSO!")

except Exception as erro:

    print("\nERRO DURANTE A EXPLORAÇÃO:")
    print(erro)
