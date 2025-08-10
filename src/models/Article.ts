import mongoose, { Document, Schema } from "mongoose";

export interface IArticle extends Document {
    titre: string;
    contenu: string;
    image: string;
    etiquettes: string[];
    user: mongoose.Types.ObjectId;
}

const articleSchema = new Schema<IArticle>({
    titre: { type: String, required: true },
    contenu: { type: String, required: true },
    image: { type: String, required: false },
    etiquettes: { type: [String], default: [] },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
});

export const Article = mongoose.model<IArticle>("Article", articleSchema);
