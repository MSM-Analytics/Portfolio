import { BLOB_URL } from './image-path';

export class ImageBuilder {

  static image(
    path: string
  ): string {

    return `${BLOB_URL}/${path}`;
  }

  static gallery(
    basePath: string,
    files: string[]
  ): string[] {

    return files.map(
      file => `${BLOB_URL}/${basePath}/${file}`
    );
  }

}