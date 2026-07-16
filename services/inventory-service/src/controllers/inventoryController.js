const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

exports.getAll = async (req, res) => {
  try {
    const items = await prisma.inventoryItem.findMany();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, quantity, price } = req.body;

    if (!name || quantity === undefined || !price) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const item = await prisma.inventoryItem.create({
      data: {
        name,
        quantity,
        price,
      },
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, quantity, price } = req.body;

    const item = await prisma.inventoryItem.update({
      where: { id: parseInt(id) },
      data: { name, quantity, price },
    });

    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.inventoryItem.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
