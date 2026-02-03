import mongoose from "mongoose";

try {
  mongoose.connect(process.env.MONGO_DB).then(() => {
    console.info("Base de datos conectada exitozamente.");
  });
} catch (error) {
    console.error(error)
}

export default mongoose