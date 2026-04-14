import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/mongoConfig.js";
import path from "path";

import authRouter from "./routerrs/authRouter.js";
import productRouter from "./routerrs/ProductRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;
dotenv.config();
connectDB();

app.use(express.json());
app.use(cors());

app.use(express.static("public")); // for css
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs"); // There are no of viewEngines(like pug ,handlebars ,ejs) so we choose ejs..
app.set("views", path.resolve("./view"));

app.use("/api/auth", authRouter);
app.use("/api/product", productRouter);

app.use("/", productRouter);


app.listen(PORT, () => {
  console.log(`Server running on port PORT`);
});
