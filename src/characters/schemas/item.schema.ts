import { Schema, Document, model } from 'mongoose';

export interface ItemDocument extends Document {
  name: string;
  description: string;
  type: string;
  weight?: number;
  quantity: number;
  value?: number;
  properties?: Record<string, any>;
}

export const itemSchema = new Schema<ItemDocument>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    type: { 
      type: String, 
      required: true,
      enum: ['weapon', 'armor', 'consumable', 'tool', 'misc', 'artifact', 'document', 'other'],
    },
    weight: { type: Number, default: 0 },
    quantity: { type: Number, default: 1, min: 1 },
    value: { type: Number, default: 0 },
    properties: { type: Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
  }
);

export const ItemModel = model<ItemDocument>('Item', itemSchema);
