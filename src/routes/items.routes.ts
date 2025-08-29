import { Router } from 'express';
import multer from 'multer';
//import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { createItem, getItems, getItem, updateItem, deleteItem } from '../controllers/items.controller';
import { resizeImage } from '../middlewares/upload';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Middleware de recorte 1:1 com sharp
/* const resizeImage = async (req: any, res: any, next: any) => {
  if (!req.file) return next();
  const filePath = path.join(__dirname, '../../uploads', req.file.filename);
  await sharp(filePath).resize(500, 500).toFile(filePath + '_resized.jpg');
  fs.renameSync(filePath + '_resized.jpg', filePath);
  next();
}; */

router.post('/', upload.single('photo'), resizeImage, createItem);
router.put('/:id', upload.single('photo'), resizeImage, updateItem);
router.delete('/:id', deleteItem);
router.get('/', getItems);
router.get('/:id', getItem);

export default router;
