import { Request, Response } from "express";
import { UserRepo } from "../repositoryBackOffice/UserRepo";

export class UserController {
 static  async create(req: Request, res: Response): Promise<void> {
    try {
      console.log(req.body);
      const userSave = await new UserRepo().save(req.body);
      res.status(201).json({
        status: "Created",
        message: "Utilisateur créé avec succès !",
        user: userSave,
      });
    } catch (err) {
      res.status(500).json({
        status: "Internal Server Error",
        message: "Erreur interne du serveur : " + err,
      });
    }
  }


  static async login(req: Request, res: Response) {
    try {
      console.log(req.body)
      
      const token = await new UserRepo().login(req.body.email,req.body.password);
      if (token === '') {
        res.status(400).json({
          status: "error",
          message: "Token is empty",
        });
      } else {
        res.status(200).json({
          status: "ok",
          message: "Successfully login",

          token: token,

        });
      }
    }
    catch (error) {
      res.status(500).json({
        status: "internal server err",
        message: "internal server err" + error,
      });
    }
  }
  static async getAll(req: Request, res: Response) {
    try {
      const users = await new UserRepo().findAll();
      res.status(200).json({
        status: "ok",
        data: users,
      });
    } catch (error) {
      res.status(500).json({
        status: "Internal Server Error",
        message: "Erreur lors de la récupération des utilisateurs : " + error,
      });
    }
  }

  static async updateRole(req: Request, res: Response) {
    try {
      const role  = req.body.role;
      const { id } = req.params;
console.log("update role",req.body)
console.log("id",id)

      const updatedUser = await new UserRepo().updateUserRole(id, role);

      res.status(200).json({
        status: "ok",
        message: "Rôle mis à jour avec succès",
        user: updatedUser,
      });
    } catch (error) {
      res.status(500).json({
        status: "Internal Server Error",
        message: "Erreur lors de la mise à jour du rôle : " + error,
      });
    }
  }




}





