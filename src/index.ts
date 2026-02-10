import app from "./app";
import { env } from "./config/env";

const PORT = env.PORT;

const startServer = () => {
  try {
    app.listen(PORT, () => {
      console.log(`server running on http//localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server ERROR", error);
  }
};

startServer();
