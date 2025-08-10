import { Router } from "express";
import { ArticleController} from "../controllerBackOffice/ArticleController"; // exporte tes fonctions directement
import { protect } from "../middleware/AuthMilddleware";
import { upload } from "../middleware/upload";

const router = Router();
router.post("/save" ,upload.single('image'),protect(["admin", "editeur","redacteur" ,"lecteur"]),ArticleController.create);
router.delete("/delete/:id" ,protect(["admin"]),ArticleController.delete);
router.put('/update/:id', protect(["admin", "editeur", "redacteur"]), ArticleController.update);
router.get('/all', protect(["admin", "editeur", "redacteur","lecteur"]), ArticleController.getAll);
router.get('/one/:id', protect(["admin", "editeur", "redacteur"]), ArticleController.getOne);

export default router;
