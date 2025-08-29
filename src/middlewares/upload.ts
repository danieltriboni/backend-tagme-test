import { Request, Response, NextFunction } from 'express';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const IMAGE_SIZE = 500; // tamanho final 1:1
const UPLOAD_DIR = path.join(__dirname, '../uploads');

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

export const resizeImage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const file = (req as any).file;
    if (!file) return next();

    const filePath = path.join(UPLOAD_DIR, file.filename);
    const tempFilePath = filePath + '_resized.jpg';

    await sharp(filePath)
      .rotate() // corrige orientação de EXIF
      .resize(IMAGE_SIZE, IMAGE_SIZE, {
        fit: 'cover',  // central crop para manter 1:1
        position: 'centre'
      })
      .jpeg({ quality: 85 })
      .toFile(tempFilePath);

    // Substitui arquivo original pelo recortado
    fs.renameSync(tempFilePath, filePath);

    next();
  } catch (err) {
    console.error('Ocorreu um erro ao redimensionar a imagem:', err);
    res.status(500).json({ error: 'Ocorreu um erro ao processar a imagem!' });
  }
};
