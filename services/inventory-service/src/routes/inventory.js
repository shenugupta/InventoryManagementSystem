const express = require("express");
const { getAll, create, update, delete: deleteItem } = require("../controllers/inventoryController");

const router = express.Router();

router.get("/", getAll);
router.post("/", create);
router.put("/:id", update);
router.delete("/:id", deleteItem);

module.exports = router;
