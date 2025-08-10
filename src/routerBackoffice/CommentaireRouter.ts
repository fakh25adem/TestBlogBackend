import { Router } from "express";
import { CommentaireController} from "../controllerBackOffice/CommentaireController"; // exporte tes fonctions directement
import { protect } from "../middleware/AuthMilddleware";
const router = Router();
router.post("/save" ,protect(["admin", "editeur","redacteur" ,"lecteur"]),CommentaireController.create);
router.get('/all/:id', protect(["admin", "editeur", "redacteur","lecteur"]), CommentaireController.getByArticle);

export default router;
