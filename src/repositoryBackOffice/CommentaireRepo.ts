import { Article } from "../models/Article";
import { Commentaire, ICommentaire } from "../models/Commentaire";
import { io } from "../server";

interface ICommentaireRepo {
    save(commentaire: any, userId: string): Promise<ICommentaire>;
    retrieveAllByArticle(articleId: string): Promise<ICommentaire[]>
}

export class CommentaireRepo implements ICommentaireRepo {
    async save(commentaire: any, userId: string): Promise<ICommentaire> {
        try {
            const newCommentaire = new Commentaire({
                text: commentaire.text,
                user: userId,
                article: commentaire.article,
            });

            const savedCommentaire = await newCommentaire.save();
            await savedCommentaire.populate('user');

            const article = await Article.findById(commentaire.article).populate("user");
            if (article && article.user && article.user._id.toString() !== userId) {
                const ownerId = article.user._id.toString();

                io.to(ownerId).emit("newNotification", {
                    type: "comment",
                    message: `${(savedCommentaire.user as any).prenom} ${(savedCommentaire.user as any).nom} a commenté votre article "${article.titre}"`,
                    time: new Date(),
                });
            }

            return savedCommentaire;
        } catch (error) {
            throw new Error("❌ Failed to create comment ! " + error);
        }
    }

    async retrieveAllByArticle(articleId: string): Promise<ICommentaire[]> {
        try {
            return await Commentaire.find({ article: articleId })
                .populate("user", "-password")
                .exec();
        } catch (error) {
            throw new Error("❌ Failed to retrieve comments ! " + error);
        }
    }
}

