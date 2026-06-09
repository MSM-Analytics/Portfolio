import dotenv from 'dotenv';
import { list } from '@vercel/blob';

dotenv.config({
  path: '.env.local'
});

const { blobs } = await list({
  token: process.env.BLOB_READ_WRITE_TOKEN
});

console.log('TOTAL:', blobs.length);

console.log(
  blobs.slice(0, 20).map(
    blob => blob.pathname
  )
);