import { User, IUser } from "../models/User"; // ton schéma mongoose
import bcrypt from "bcryptjs";
const jwt = require('jsonwebtoken');

interface IUserRepo {
  save(user: IUser): Promise<IUser>;
  login(email: string, password: string): Promise<string>;
}

export class UserRepo implements IUserRepo {

  async save(user: IUser): Promise<IUser> {
    try {
      const newUser = new User({
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        password: user.password,
        role: user.role,
      });

      return await newUser.save();
    } catch (error) {
      throw new Error("Failed to create user! " + error);
    }
  }
  async login(email: string, password: string): Promise<string> {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('user not found');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('password invalid');
    }

    const token = jwt.sign(
      { id: user._id ,email:user.email,nom:user.nom,prenom:user.prenom,role:user.role },
      process.env.JWT_SECRET || "MyKey@SuperSecret!Token",
      { expiresIn: process.env.JWT_EXPIRES_IN||'72h' }
    );
    return token;


  }
async findAll() {
  try {
    return  User.find({ role: { $ne: "admin" } }).select("-password");
  } catch (error) {
    throw new Error("Impossible de récupérer la liste des utilisateurs"+error);
  }
}

async updateUserRole(userId: string, role: string) {
  try {
    console.log('role in repo',role)
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true }
    ).select("-password");

    return updatedUser;
  } catch (error) {
    throw new Error("Impossible de mettre à jour le rôle de l'utilisateur"+error);
  }
}


 
}
