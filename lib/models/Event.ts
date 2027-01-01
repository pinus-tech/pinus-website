import mongoose from "mongoose";
import {
  EVENT_CATEGORIES,
  EVENT_SUBCOMS,
  type EventCategoryKey,
  type EventSubcom,
} from "@/lib/content/constants";

export {
  EVENT_CATEGORIES,
  EVENT_SUBCOMS,
  type EventCategoryKey,
  type EventSubcom,
};

export interface IEvent extends mongoose.Document {
  slug?: string;
  title: string;
  description: string;
  subcom: string;
  category: EventCategoryKey;
  when: string;
  date?: string;
  thumbnailUrl?: string;
  imageAlt?: string;
  imageCredit?: string;
  href?: string;
  signupUrl?: string;
  signupCloses?: string;
  featured: boolean;
  order: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new mongoose.Schema<IEvent>(
  {
    slug: { type: String, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    subcom: { type: String, required: true, default: "Core Exco", trim: true },
    category: {
      type: String,
      enum: EVENT_CATEGORIES,
      default: "welfare",
    },
    when: { type: String, default: "", trim: true },
    date: { type: String, trim: true },
    thumbnailUrl: { type: String, trim: true },
    imageAlt: { type: String, trim: true },
    imageCredit: { type: String, trim: true },
    href: { type: String, trim: true },
    signupUrl: { type: String, trim: true },
    signupCloses: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

eventSchema.index({ published: 1, featured: 1, order: 1, createdAt: -1 });

export default (mongoose.models.Event as mongoose.Model<IEvent>) ||
  mongoose.model<IEvent>("Event", eventSchema);
