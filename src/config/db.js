import { connect } from "mongoose";
import { config  } from "dotenv";
config();

export async function connectDB() {
    try {
        await connect(String(process.env.MONGO_URI));
        console.log('Database connectted');
    } catch (error) {
        console.error(`Error on connected on database ${error.message}`);
    }
}