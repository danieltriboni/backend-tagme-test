import { Request, Response } from 'express';
import Item from '../models/item.model';

export const createItem = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    let photoUrl;
    if (req.file) {
      photoUrl = `/uploads/${req.file.filename}`;
    }

    const item = await Item.create({ title, description, photoUrl });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: 'Error creating item' });
  }
};

export const getItems = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, sort = 'createdAt:desc', title } = req.query as any;

    const [sortField, sortOrder] = sort.split(':');
    const query: any = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }

    const items = await Item.find(query)
      .sort({ [sortField]: sortOrder === 'desc' ? -1 : 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Item.countDocuments(query);

    res.json({ total, page: parseInt(page), limit: parseInt(limit), items });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching items' });
  }
};

export const getItem = async (req: Request, res: Response) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching item' });
  }
};

export const updateItem = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;

    const updateData: any = { title, description };
    if (req.file) {
      updateData.photoUrl = `/uploads/${req.file.filename}`;
    }

    const item = await Item.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!item) return res.status(404).json({ error: 'Item not found' });

    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Error updating item' });
  }
};

export const deleteItem = async (req: Request, res: Response) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item não encontrado!' });
    res.json({ message: 'Item excluído com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Ocorreu um erro ao excluir o item!' });
  }
};
