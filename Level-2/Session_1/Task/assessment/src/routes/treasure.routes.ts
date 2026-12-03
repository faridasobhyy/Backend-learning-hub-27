
import { Router } from "express";
import { getAllTreasures, createTreasure, getTreasureById } from "../controllers/treasure.controller";
import { authMiddleware } from "../middleware/auth";
import { validateTreasure } from "../middleware/validateTreasure";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Treasures
 *   description: Treasure management endpoints
 */

/**
 * @swagger
 * /treasures:
 *   get:
 *     tags: [Treasures]
 *     summary: Get all treasures
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter treasures by category
 *     responses:
 *       200:
 *         description: Treasures retrieved successfully
 *       500:
 *         description: Server error
 */
router.get("/", getAllTreasures);

/**
 * @swagger
 * /treasures:
 *   post:
 *     tags: [Treasures]
 *     summary: Create a new treasure
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Treasure'
 *     responses:
 *       201:
 *         description: Treasure created successfully
 *       400:
 *         description: Invalid treasure data
 *       401:
 *         description: Unauthorized - token missing or invalid
 *       500:
 *         description: Server error
 */
router.post("/", authMiddleware, validateTreasure, createTreasure);

/**
 * @swagger
 * /treasures/{id}:
 *   get:
 *     tags: [Treasures]
 *     summary: Get a treasure by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB treasure ID
 *     responses:
 *       200:
 *         description: Treasure found
 *       404:
 *         description: Treasure not found
 *       500:
 *         description: Server error
 */
router.get("/:id", getTreasureById);

/**
 * @swagger
 * components:
 *   schemas:
 *     Treasure:
 *       type: object
 *       required:
 *         - name
 *         - category
 *         - value
 *       properties:
 *         name:
 *           type: string
 *           example: Golden Compass
 *         category:
 *           type: string
 *           example: Artifact
 *         value:
 *           type: number
 *           example: 5000
 *         description:
 *           type: string
 *           example: An ancient golden compass
 */

export default router;
