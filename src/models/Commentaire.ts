import mongoose, { Document, Schema } from "mongoose";

export interface ICommentaire extends Document {
  text: string;
  user: mongoose.Types.ObjectId;
  article: mongoose.Types.ObjectId; 
  createdAt: Date;
}

const commentaireSchema = new Schema<ICommentaire>(
  {
    text: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    article: { type: Schema.Types.ObjectId, ref: "Article", required: true },
  },
  {
    timestamps: true, 
  }
);

export const Commentaire = mongoose.model<ICommentaire>("Commentaire",commentaireSchema);
