import { Request, Response } from "express";
import { ArticleRepo } from "../repositoryBackOffice/ArticleRepo";

export class ArticleController {
    static async create(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.user?.id;
            let image = req.file?.filename || null;
             console.log('file:', req.file);
            const articleSave = await new ArticleRepo().save(req.body, image,userId);
            res.status(201).json({
                status: "Created",
                message: "Article créé avec succès !",
                article: articleSave,
            });
        } catch (err) {
            res.status(500).json({
                status: "Internal Server Error",
                message: "Erreur interne du serveur : " + err,
            });
        }
    }

    static async getOne(req: Request, res: Response): Promise<void> {
        try {
            const article = await new ArticleRepo().retrieveById(req.params.id);
            if (!article) {
                res.status(404).json({ status: "Not Found", message: "Article non trouvé" });
                return;
            }
            res.status(200).json({
                status: "Ok",
                message: "Article trouvé",
                data: article,
            });
        } catch (err) {
            res.status(500).json({
                status: "Internal Server Error",
                message: "Erreur interne : " + err,
            });
        }
    }

    static async getAll(req: Request, res: Response): Promise<void> {
        try {
            const articles = await new ArticleRepo().retrieveAll();
            res.status(200).json({
                status: "Ok",
                message: "Liste des articles récupérée",
                data: articles,
            });
        } catch (err) {
            res.status(500).json({
                status: "Internal Server Error",
                message: "Erreur interne : " + err,
            });
        }
    }

    static async update(req: Request, res: Response): Promise<void> {
        try {
            const userId = req.user?.id;
            const userRole = req.user?.role;
            console.log('artcile to update ',req.body)

            const articleUpdated = await new ArticleRepo().update(req.params.id, req.body, userRole, userId);
            if (!articleUpdated) {
                res.status(404).json({ status: "Not Found", message: "Article non trouvé" });
                return;
            }
            res.status(200).json({
                status: "Ok",
                message: "Article mis à jour avec succès",
                data: articleUpdated,
            });
        } catch (err) {
            res.status(500).json({
                status: "Internal Server Error",
                message: "Erreur interne : " + err,
            });
        }
    }

    static async delete(req: Request, res: Response): Promise<void> {
        try {
            const articleDeleted = await new ArticleRepo().delete(req.params.id);
            if (!articleDeleted) {
                res.status(404).json({ status: "Not Found", message: "Article non trouvé" });
                return;
            }
            res.status(200).json({
                status: "Ok",
                message: "Article supprimé avec succès",
            });
        } catch (err) {
            res.status(500).json({
                status: "Internal Server Error",
                message: "Erreur interne : " + err,
            });
        }
    }
}
