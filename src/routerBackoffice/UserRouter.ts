import { Router } from "express";
import { upload } from "../middleware/upload";
import { UserController} from "../controllerBackOffice/UserController"; // exporte tes fonctions directement
import rateLimit from "express-rate-limit";
import { protect } from "../middleware/AuthMilddleware";

const router = Router();
const Limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: "Trop de tentatives de connexion. Réessayez plus tard."
});


router.post("/save",Limiter,  UserController.create);
router.post("/login",Limiter,  UserController.login);
router.get("/all",protect(["admin"]),  UserController.getAll);
router.put("/updateRole/:id",protect(["admin"]),  UserController.updateRole);


export default router;
