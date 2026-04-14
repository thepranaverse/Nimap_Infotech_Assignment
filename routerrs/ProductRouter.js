import { Router } from "express";
import productModel from "../models/productModel.js";

import {
  addProduct,
  updateProduct,
  removeProduct,
} from "../controllers/productController.js";

import {
  renderProductCard,
  renderProductsPage,
} from "../controllers/productRenderController.js";

const productRouter = Router();

productRouter.get("/add-product", (req, res) => {
  res.render("addProduct");
});

productRouter.get("/edit/:id", async (req, res) => {
  const product = await productModel.findById(req.params.id);
  res.render("editProduct", { product });
});

//general routes
productRouter.get("/", renderProductsPage);
productRouter.get("/:id", renderProductCard);

// form actions
productRouter.post("/add", addProduct);
productRouter.post("/update/:id", updateProduct);
productRouter.post("/remove/:id", removeProduct);

export default productRouter;
