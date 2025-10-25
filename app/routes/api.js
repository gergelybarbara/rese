import Router from "express";
import ResearcherController from "../controllers/researcherController.js";
import ResearchController from "../controllers/researchController.js";
const router = Router();

router.get("/researchers", ResearcherController.index);
router.post("/researchers", ResearcherController.store);
router.put("/researchers", ResearcherController.update);
router.delete("/researchers", ResearcherController.destroy);

router.get("/researches", ResearchController.index);
router.post("/researches", ResearchController.store);
router.put("/researches", ResearchController.update);
router.delete("/researches", ResearchController.destroy); 

export default router;