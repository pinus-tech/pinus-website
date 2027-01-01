import mongoose from "mongoose";
import { GUIDE_CHAPTERS, type GuideChapter } from "@/lib/content/constants";

export { GUIDE_CHAPTERS, type GuideChapter };

export interface IGuideSection {
  label: string;
  anchorId: string;
}

export interface IGuide extends mongoose.Document {
  slug: string;
  title: string;
  chapter: GuideChapter;
  order: number;
  sections: IGuideSection[];
  content: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const guideSectionSchema = new mongoose.Schema<IGuideSection>(
  {
    label: { type: String, required: true, trim: true },
    anchorId: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const guideSchema = new mongoose.Schema<IGuide>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    title: { type: String, required: true, trim: true },
    chapter: {
      type: String,
      enum: GUIDE_CHAPTERS,
      required: true,
      default: "Before Acceptance",
    },
    order: { type: Number, default: 0 },
    sections: { type: [guideSectionSchema], default: [] },
    content: { type: String, default: "" },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

guideSchema.index({ chapter: 1, order: 1 });

export default (mongoose.models.Guide as mongoose.Model<IGuide>) ||
  mongoose.model<IGuide>("Guide", guideSchema);
