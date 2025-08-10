
import express, { Application, Request, Response } from "express";
import cors from 'cors';
import Database from "./config/database";
import bodyParser from 'body-parser';
import 'reflect-metadata';
import UserRouter from "./routerBackoffice/UserRouter";
import rateLimit from 'express-rate-limit';
import ArticleRouter from "./routerBackoffice/ArticleRouter";
import CommentaireRouter from "./routerBackoffice/CommentaireRouter";
import { Server } from 'socket.io';
import { createServer, Server as HttpServer } from 'http';

class App {
  public app: Application;
  public httpServer: HttpServer;
  public io: Server;

  constructor() {
    this.app = express();
    this.plugins();
    this.databaseSync();
    this.routes();

    this.httpServer = createServer(this.app);

    this.io = new Server(this.httpServer, {
      cors: { origin: "http://localhost:4200" },
    });

    this.io.on("connection", (socket) => {
      console.log("Un client est connecté: ", socket.id);
      socket.onAny((event, ...args) => {
        console.log(`Reçu événement: ${event}`, args);
      });
      socket.on("registerUser", (userId: string) => {
        socket.join(userId);
        console.log(`Socket ${socket.id} a rejoint la room userId: ${userId}`);
      });
      socket.on("join", (articleId: string) => {
        console.log(`Socket ${socket.id} rejoint la room: ${articleId}`);
        socket.join(articleId);
      });

      socket.on("disconnect", () => {
        console.log("Client déconnecté: ", socket.id);
      });
    });
  }

  protected plugins(): void {
    const corsOptions = {
      origin: ["http://localhost:4200"],
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
      credentials: true,
    };

    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 150,
      message: "Trop de requêtes venant de cette IP, veuillez réessayer plus tard.",
      standardHeaders: true,
      legacyHeaders: false,
    });

    this.app.use(limiter);
    this.app.use(cors(corsOptions));
    this.app.use(bodyParser.json({ limit: "50mb" }));
    this.app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
  }

  protected databaseSync(): void {
    Database.getInstance();
  }

  protected routes(): void {
    this.app.route("/").get((req: Request, res: Response) => {
      res.send("welcome to node js ");
    });

    this.app.use(express.static('public'));
    this.app.use("/api/user", UserRouter);
    this.app.use("/api/article", ArticleRouter);
    this.app.use("/api/commentaire", CommentaireRouter);
  }

  public start(port: number): void {
    this.httpServer.listen(port, () => {
      console.log(`🚀 Le serveur est en cours d'exécution sur le port ${port}`);
    });
  }
}

const appInstance = new App();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 4700;

appInstance.start(PORT);

export const io = appInstance.io;
