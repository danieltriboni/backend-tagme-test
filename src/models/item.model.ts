import mongoose, { Schema, Document } from 'mongoose';

export interface IItem extends Document {
  title: string;
  description: string;
  photoUrl?: string;
}

const ItemSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  photoUrl: { type: String }
}, { timestamps: true });

export default mongoose.model<IItem>('Item', ItemSchema);
