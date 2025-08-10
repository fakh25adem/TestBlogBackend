import { Article, IArticle } from "../models/Article";
interface IArticleRepo {
    save(article: IArticle, image: string | null,userId:any): Promise<IArticle>;
    retrieveById(id: string): Promise<IArticle | null>;
    retrieveAll(): Promise<IArticle[]>;
    update( id: string, articleData: IArticle,role: any,idUser:string): Promise<IArticle | null>;
    delete(id: string): Promise<IArticle | null>;
}
export class ArticleRepo implements IArticleRepo {
    async save(article: IArticle, image: string | null,userId:any): Promise<IArticle> {
        try {
            console.log("article repo", article)
            const newArticle = new Article({
                titre: article.titre,
                contenu: article.contenu,
                image: image,
                etiquettes: article.etiquettes,
                user: userId,
            });

            return await newArticle.save();
        } catch (error) {
            throw new Error("Failed to create article ! " + error);
        }
    }

    async retrieveById(id: string): Promise<IArticle | null> {
        return await Article.findById(id).populate("user").exec();
    }

    async retrieveAll(): Promise<IArticle[]> {
        return await Article.find().populate("user" ,"-password").exec();
    }

    async update(id: string, data: any,role:any,idUser:string): Promise<IArticle | null> {

        try {
            const article = await Article.findById(id);
            if (!article) {
                throw new Error("Article non trouvé");
            }


            if (role == "rédacteur") {
                
                if (article.user.toString() !== idUser) {
                    throw new Error("Vous ne pouvez modifier que vos propres articles");
                }
            }
            console.log('data',data)
            article.titre = data.titre || article.titre;
            article.contenu = data.contenu || article.contenu;
            article.etiquettes = data.etiquettes || article.etiquettes;
            await article.save();

            return article;
        }
        catch (error) {
            throw new Error("Failed to update article ! " + error);
        }
    }


    async delete(id: string): Promise<IArticle | null> {
        return await Article.findByIdAndDelete(id).exec();
    }
}
