import mongoose, { ConnectOptions } from "mongoose";
import * as dotenv from "dotenv";

dotenv.config({ path: '.env' });

class Database {
  private static instance: Database;
  private MONGO_URI = process.env.MONGO_URI as string;

  private constructor() {
    this.connectToMongo();
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  private async connectToMongo() {
    try {
      await mongoose.connect(this.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      } as ConnectOptions);

      console.log("✅ MongoDB connection established successfully");

      mongoose.connection.once("open", () => {
        console.log("📦 MongoDB is ready for queries");
      });

    } catch (error) {
      console.error("❎ Unable to connect to MongoDB:", error);
    }
  }
}

export default Database;
