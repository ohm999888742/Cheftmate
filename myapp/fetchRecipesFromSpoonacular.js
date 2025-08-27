// import axios from 'axios';
// import { SPOONACULAR_API_KEY } from '@env'; // Ensure you have your API key stored in an .env file

// const fetchRecipesFromSpoonacular = async (ingredients) => {
//     try {
//         const response = await axios.get("https://api.spoonacular.com/recipes/findByIngredients", {
//             params: {
//                 ingredients: ingredients,
//                 number: 5,
//                 apiKey: SPOONACULAR_API_KEY,
//             }
//         });
//         return response.data;
//     } catch (error) {
//         console.error("Error fetching recipes:", error);
//         return [];
//     }
// };

// export default fetchRecipesFromSpoonacular;
// -------------------------------------------------------------------
// import axios from 'axios';
// import { SPOONACULAR_API_KEY } from '@env'; // ตรวจสอบว่าค่าถูกโหลด

// const fetchRecipesFromSpoonacular = async (ingredients) => {
//     try {
//         const formattedIngredients = ingredients.split(" ").join(","); // แปลง space เป็น comma
//         const response = await axios.get("https://api.spoonacular.com/recipes/findByIngredients", {
//             params: {
//                 ingredients: formattedIngredients,
//                 number: 5,
//                 apiKey: SPOONACULAR_API_KEY,
//             }
//         });
//         return response.data;
//     } catch (error) {
//         console.error("Error fetching recipes:", error);
//         return [];
//     }
// };

// export default fetchRecipesFromSpoonacular;

import axios from 'axios';
import { SPOONACULAR_API_KEY } from '@env';

const fetchRecipesFromSpoonacular = async (ingredients) => {
  try {
    const formattedIngredients = ingredients.split(" ").join(",");
    const response = await axios.get("https://api.spoonacular.com/recipes/findByIngredients", {
      params: {
        ingredients: formattedIngredients,
        number: 5,
        apiKey: SPOONACULAR_API_KEY,
      }
    });

    const recipes = response.data;

    // เรียกข้อมูลเพิ่มเติมแต่ละ recipe เพื่อนำ instructions มา
    const detailedRecipes = await Promise.all(
      recipes.map(async (recipe) => {
        try {
          const detailResponse = await axios.get(`https://api.spoonacular.com/recipes/${recipe.id}/information`, {
            params: {
              apiKey: SPOONACULAR_API_KEY,
            },
          });

          return {
            id: recipe.id,
            title: recipe.title,
            image: recipe.image,
            ingredients: ingredients,
            instructions: detailResponse.data.instructions, // เพิ่ม instructions
          };
        } catch (err) {
          console.error(`Error fetching details for recipe ID ${recipe.id}:`, err);
          return recipe; // fallback ถ้า error
        }
      })
    );

    return detailedRecipes;
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};

export default fetchRecipesFromSpoonacular;

