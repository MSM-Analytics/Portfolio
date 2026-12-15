import { imageUrl } from './image-path';

export class ImageBuilder {

  static image(
    path: string
  ): string {

    return `${imageUrl}/${path}`;
  }

  static gallery(
    basePath: string,
    files: string[]
  ): string[] {

    return files.map(
      file => `${imageUrl}/${basePath}/${file}`
    );
  }

}