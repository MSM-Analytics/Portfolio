
import urllib.parse
from sqlalchemy import create_engine

# ==========================================
# 1. CONFIGURAÇÕES DO SQL SERVER
# ==========================================

SERVIDOR = "DESKTOP-330S"
BANCO = "Treino"

DRIVER = "ODBC Driver 17 for SQL Server"

# ==========================================
# 2. CONFIGURAÇÃO DOS PARÂMETROS
# ==========================================

parametros = urllib.parse.quote_plus(
    f"DRIVER={{{DRIVER}}};"
    f"SERVER={SERVIDOR};"
    f"DATABASE={BANCO};"
    "Trusted_Connection=yes;"
    "TrustServerCertificate=yes;"
)

# ==========================================
# 3. CRIAÇÃO DA CONEXÃO
# ==========================================

engine = create_engine(
    f"mssql+pyodbc:///?odbc_connect={parametros}",
    pool_pre_ping=True
)
