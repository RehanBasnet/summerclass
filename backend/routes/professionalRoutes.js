import express from "express";
import { addUser, deleteProfessional, getAllProfessionals, test, updateProfessional } from "../controller/professionalController.js";

const router = express.Router();

router.route("/test").get(test);

router.route("/add").post(addUser);

router.route("/get/all").get(getAllProfessionals);

router.put("/update/:id", updateProfessional);

router.delete("/delete/:id", deleteProfessional);

export default router;