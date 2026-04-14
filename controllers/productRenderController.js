// UI
import productModel from "../models/productModel.js";

const renderProductsPage = async (req, res) => {
  try {
    const products = await productModel.find();

    return res.render("home", { products });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error loading page");
  }
};

const renderProductCard = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("ID:", id); 

    const product = await productModel.findById(id);

    console.log("PRODUCT:", product); 

    if (!product) {
      return res.status(404).send("Product not found");
    }

    return res.render("productCard", { product });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error loading page");
  }
};

export { renderProductsPage, renderProductCard };
