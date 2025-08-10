import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import {User} from '../models/User';

interface JwtPayload {
  id: string;
}
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: any;
        role: string;
        email?: string;
        // ajoute d'autres propriétés si besoin
      };
    }
  }
}

export const protect = (roles: string[] = []) => async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      res.status(401).json({ message: "Accès refusé, token manquant." });
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "MyKey@SuperSecret!Token") as JwtPayload;
    if (!decoded?.id) {
      res.status(401).json({ message: "Token invalide." });
      return;
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      res.status(401).json({ message: "Utilisateur non trouvé." });
      return;
    }

    if (roles.length && !roles.includes(user.role)) {
      res.status(403).json({ message: "Accès interdit, rôle non autorisé." });
      return;
    }
    req.user = {
      id: user._id,
      role: user.role,
      email: user.email,
    };

    next();
  } catch (error) {
    console.error("Erreur d'authentification:", error);
    res.status(401).json({ message: "Token invalide ou expiré." });
  }
};
