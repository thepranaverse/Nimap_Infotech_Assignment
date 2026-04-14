import productModel from "../models/productModel.js";

const addProduct = async (req, res) => {
  try {
    const { productName, category, price } = req.body;

    await productModel.create({ productName, category, price });

    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.status(500).send("Error adding product");
  }
};

const getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findById(id).populate("category");

    if (!product) {
      return res.status(404).json({ message: "Product not found!" });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await productModel.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
    });

    res.redirect("/"); 
  } catch (error) {
    console.log(error);
    res.status(500).send("Error updating product");
  }
};

const removeProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await productModel.findByIdAndDelete(id);

    res.redirect("/"); 
  } catch (error) {
    console.log(error);
    res.status(500).send("Error deleting product");
  }
};

export { addProduct, getProduct, updateProduct, removeProduct };
