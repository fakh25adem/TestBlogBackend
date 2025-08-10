import { Request, Response } from "express";
import { CommentaireRepo } from "../repositoryBackOffice/CommentaireRepo";
import { io } from '../server'; 

const commentaireRepo = new CommentaireRepo();

export class CommentaireController {
    static async create(req: Request, res: Response) {
        try {
            console.log("req.body add comments ",req.body)
            const userId = req?.user?.id;
            const newCommentaire = await commentaireRepo.save(req.body, userId);
             io.to(req.body.article).emit("newComment", newCommentaire);

            res.status(201).json({
                status: "Created",
                message: "✅ Commentaire créé avec succès",
                commentaire: newCommentaire,
            });
        } catch (error) {
            res.status(500).json({
                status: "Internal Server Error",
                message: "Erreur interne du serveur : " + error,
            });
        }
    }

    static async getByArticle(req: Request, res: Response) {
        try {
            const articleId  = req.params.id;

            const commentaires = await commentaireRepo.retrieveAllByArticle(articleId);
            res.status(200).json(
                {status: "Found",
                message: "✅ Commentaire get avec succès",
                commentaire: commentaires
            });
        } catch (error) {
            res.status(500).json({
                status: "internal server err",
                message: "internal server err" + error,
            });
        }
    }

}
