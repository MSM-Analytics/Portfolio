import { list } from '@vercel/blob';

export default async function handler(
  req: any,
  res: any
) {
  try {

    const { blobs } = await list();

    return res.status(200).json(blobs);

  } catch (error) {

    return res.status(500).json({
      error
    });

  }
}