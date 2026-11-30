import express from "express";
import qualificationCtrl from "../controllers/qualification.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router
  .route("/api/qualifications")
  .get(authCtrl.requireSignin, qualificationCtrl.list)
  .post(authCtrl.requireSignin, authCtrl.requireAdmin, qualificationCtrl.create)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, qualificationCtrl.removeAll);

router
  .route("/api/qualifications/:qualificationId")
  .get(authCtrl.requireSignin, qualificationCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, qualificationCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.requireAdmin, qualificationCtrl.remove);

router.param("qualificationId", qualificationCtrl.qualificationById);

export default router;