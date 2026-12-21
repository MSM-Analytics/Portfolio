
import { parseProductPath } from './parse-catalog.mjs';

// ============================================================
// 1. CONFIGURAÇÕES
// ============================================================

const GITHUB_OWNER = 'MSM-Analytics';
const GITHUB_REPOSITORY = 'ecommerce_images';

// ATENÇÃO: confirmar se a branch correta é "mai" ou "main".
const GITHUB_BRANCH = 'mai';

const CACHE_TTL = 10 * 60 * 1000; // 10 minutos

const IMAGE_BASE =
  `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPOSITORY}/${GITHUB_BRANCH}`;

// Cache em memória da instância do Render.
let catalogCache = null;
let cacheTimestamp = 0;

// Evita várias consultas simultâneas ao GitHub.
let pendingRequest = null;


// ============================================================
// 2. CONSULTAR CATÁLOGO NO GITHUB
// ============================================================

async function buscarCatalogoGitHub() {

  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    throw new Error(
      'Variável GITHUB_TOKEN não configurada no Render.'
    );
  }

  const endpoint =
    `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPOSITORY}/git/trees/${GITHUB_BRANCH}?recursive=1`;

  const response = await fetch(endpoint, {

    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'ecommerce-api'
    }

  });

  const text = await response.text();

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(
      `Resposta inválida do GitHub: ${text.slice(0, 500)}`
    );
  }

  if (!response.ok) {

    throw new Error(
      `GitHub HTTP ${response.status}: ${JSON.stringify(data)}`
    );

  }

  if (!Array.isArray(data.tree)) {

    throw new Error(
      `Resposta do GitHub sem árvore de arquivos: ${JSON.stringify(data)}`
    );

  }

  // ==========================================================
  // 3. FILTRAR ARQUIVOS
  // ==========================================================

  const blobs = data.tree
    .filter(item => item.type === 'blob')
    .map(item => ({
      pathname: item.path
    }));

  // ==========================================================
  // 4. ORGANIZAR PRODUTOS E IMAGENS
  // ==========================================================

  const productsMap = new Map();

  for (const blob of blobs) {

    const parts = blob.pathname.split('/');

    // Estrutura:
    // adulto/masculino/acessorios/bonés/produto/img_1.jpg

    if (parts.length < 6) {
      continue;
    }

    const productKey =
      parts.slice(0, 5).join('/');

    if (!productsMap.has(productKey)) {

      const product = parseProductPath(
        blob.pathname
      );

      if (!product) {
        continue;
      }

      productsMap.set(productKey, {
        ...product,
        images: []
      });

    }

    const entry = productsMap.get(productKey);

    if (!entry) {
      continue;
    }

    // Codifica caracteres especiais sem alterar as barras.
    const imagePath = blob.pathname
      .split('/')
      .map(segment => encodeURIComponent(segment))
      .join('/');

    entry.images.push(
      `${IMAGE_BASE}/${imagePath}`
    );

  }

  return Array.from(productsMap.values());

}


// ============================================================
// 5. GERENCIAR CACHE
// ============================================================

async function obterCatalogo() {

  const agora = Date.now();

  // Cache válido: não consulta novamente o GitHub.
  if (
    catalogCache &&
    agora - cacheTimestamp < CACHE_TTL
  ) {
    return catalogCache;
  }

  // Já existe uma consulta em andamento.
  // Reutiliza a mesma promessa.
  if (pendingRequest) {
    return pendingRequest;
  }

  pendingRequest = buscarCatalogoGitHub();

  try {

    const catalogo = await pendingRequest;

    catalogCache = catalogo;
    cacheTimestamp = Date.now();

    return catalogo;

  } finally {

    pendingRequest = null;

  }

}


// ============================================================
// 6. ENDPOINT DA API
// ============================================================

export default async function handler(req, res) {

  if (req.method !== 'GET') {

    res.setHeader('Allow', 'GET');

    return res.status(405).json({
      message: 'Método não permitido.'
    });

  }

  try {

    const catalogo = await obterCatalogo();

    return res.status(200).json(catalogo);

  } catch (error) {

    console.error(
      '[CATALOG API ERROR]',
      error
    );

    return res.status(500).json({

      message:
        error instanceof Error
          ? error.message
          : String(error)

    });

  }

}
