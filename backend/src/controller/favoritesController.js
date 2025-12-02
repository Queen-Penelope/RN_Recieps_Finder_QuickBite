import { eq, and } from "drizzle-orm";
import { db } from "../config/db.js";
import { favoritesTable } from "../db/schema.js";

// =============================
// ADD FAVORITE
// =============================
export const addFavorite = async (req, res) => {
  try {
    const { userId, recipeId, title, image, cookingTime, servings } = req.body;

    if (!userId || !recipeId || !title) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const recipeIdNum = Number(recipeId);

    const newFav = await db
      .insert(favoritesTable)
      .values({
        userId,
        recipeId: recipeIdNum,
        title,
        image,
        cookingTime,
        servings,
      })
      .returning();

    res.status(201).json(newFav[0]);
  } catch (error) {
    console.error("ERROR in addFavorite:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// =============================
// GET ALL FAVORITES OF A USER
// =============================
export const getFavourites = async (req, res) => {
  try {
    const { userId } = req.params;

    const userFavs = await db
      .select()
      .from(favoritesTable)
      .where(eq(favoritesTable.userId, userId));

    res.status(200).json(userFavs);
  } catch (error) {
    console.error("ERROR in getFavourites:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// =============================
// DELETE A FAVORITE
// =============================
export const deleteFromFavourites = async (req, res) => {
  try {
    const { userId, recipeId } = req.params;
    const recipeIdNum = Number(recipeId);

    const deleted = await db
      .delete(favoritesTable)
      .where(
        and(
          eq(favoritesTable.userId, userId),
          eq(favoritesTable.recipeId, recipeIdNum)
        )
      )
      .returning();

    if (deleted.length === 0) {
      return res.status(404).json({ message: "Favorite not found" });
    }

    res.status(200).json({ message: "Favorite removed successfully" });
  } catch (error) {
    console.error("ERROR in deleteFromFavourites:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
