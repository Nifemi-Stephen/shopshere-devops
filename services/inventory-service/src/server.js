import dotenv from "dotenv";

dotenv.config();

import app from "./app.js";

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
    console.log(`🚀 Inventory Service running on port ${PORT}`);
});