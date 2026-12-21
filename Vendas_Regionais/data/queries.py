
# ============================================================
# CONSULTAS SQL DO PROJETO
# ============================================================

# Consulta principal: vendas com suas respectivas dimensões.
# A granularidade será preservada: uma linha por registro da fato.

QUERY_VENDAS = """

SELECT

    -- ========================================================
    -- 1. CALENDÁRIO
    -- ========================================================

    cal.Data AS data,
    cal.Ano AS ano,
    cal.[Mês] AS mes,
    cal.NomeMês AS nome_mes,
    cal.NomeMêsAbv AS nome_mes_abrev,
    cal.AnoMes AS ano_mes,
    cal.DiaSemana AS dia_semana,

    -- ========================================================
    -- 2. DIMENSÕES COMERCIAIS
    -- ========================================================

    pais.pais,
    pais.pais_abrev,

    produto.produto,

    segmento.segmento,

    desconto.desconto AS faixa_desconto,

    -- ========================================================
    -- 3. INDICADORES DA TABELA FATO
    -- ========================================================

    vendas.quantidade,
    vendas.custo_fabricacao,
    vendas.preco_venda,
    vendas.vendas_brutas,
    vendas.desconto AS valor_desconto,
    vendas.vendas,
    vendas.custo_venda,
    vendas.lucro,

    -- Identificador da linha de origem
    vendas.id_linha

FROM dw.fVendas AS vendas

-- ============================================================
-- 4. RELACIONAMENTO COM AS DIMENSÕES
-- ============================================================

INNER JOIN dw.dCalendario AS cal
    ON vendas.sk_data = cal.sk_data

INNER JOIN dw.dPais AS pais
    ON vendas.sk_pais = pais.sk_pais

INNER JOIN dw.dProduto AS produto
    ON vendas.sk_produto = produto.sk_produto

INNER JOIN dw.dSegmento AS segmento
    ON vendas.sk_segmento = segmento.sk_segmento

INNER JOIN dw.dDesconto AS desconto
    ON vendas.sk_desconto = desconto.sk_desconto

-- ============================================================
-- 5. ORDENAÇÃO DOS REGISTROS
-- ============================================================

ORDER BY
    cal.Data,
    vendas.id_linha;

"""
