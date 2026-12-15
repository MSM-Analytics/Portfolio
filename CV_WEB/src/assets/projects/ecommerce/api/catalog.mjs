import { parseProductPath } from './parse-catalog.mjs';

export default async function handler(req, res) {

  try {


    const response = await fetch(
      'https://api.github.com/repos/MSM-Analytics/ecommerce_images/git/trees/mai?recursive=1',
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'ecommerce-api'
        }
      }
    );

    const text = await response.text();

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`Resposta inválida do GitHub: ${text.slice(0, 500)}`);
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


    const blobs = data.tree
      .filter(
        item => item.type === 'blob'
      )
      .map(
        item => ({
          pathname: item.path
        })
      );

    const IMAGE_BASE =
      'https://raw.githubusercontent.com/MSM-Analytics/ecommerce_images/mai';

    const productsMap =
      new Map();

    for (const blob of blobs) {

      const parts =
        blob.pathname.split('/');

      // estrutura:
      // adulto/masculino/acessorios/bonés/produto/img_1.jpg

      if (parts.length < 6) {
        continue;
      }

      const productKey =
        parts.slice(0, 5).join('/');

      if (!productsMap.has(productKey)) {

        const product =
          parseProductPath(
            blob.pathname
          );

        if (!product) {
          continue;
        }

        productsMap.set(
          productKey,
          {
            ...product,
            images: []
          }
        );
      }

      const entry =
        productsMap.get(productKey);

      if (!entry) {
        continue;
      }

      entry.images.push(
        `${IMAGE_BASE}/${blob.pathname}`
      );
    }

    return res.status(200).json(
      Array.from(
        productsMap.values()
      )
    );

  } catch (error) {

    console.error(error);

    return res.status(500).json({

      message:
        error instanceof Error
          ? error.message
          : String(error)

    });

  }

}