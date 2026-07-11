require("dotenv").config();
const connectDB = require("../config/db");
const Project = require("../models/Project");

const removeDummy = async () => {
  try {
    await connectDB();
    await Project.deleteMany({ image: { $regex: "dummy", $options: "i" } });
    console.log("Successfully removed dummy projects!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

removeDummy();
