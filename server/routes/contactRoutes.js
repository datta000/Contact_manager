const express= require("express")
const router = express.Router();
const {getContact, postContact,putContact,deleteContact,getAContact} =  require("../controllers/contactController");
const validateToken = require("../middleware/validateTokenHandler");

router.use(validateToken)
router.route("/").get(getContact).post(postContact)
router.route("/:id").put(putContact).delete(deleteContact).get(getAContact)
module.exports=router;