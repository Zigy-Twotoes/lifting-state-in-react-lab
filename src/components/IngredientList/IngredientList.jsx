import React, { useState } from "react";
import BurgerStack from "../BurgerStack/BurgerStack";


const IngredientList = ({availableIngredients, setStack, stack}) => {
  const HandleClickAdd = (ingredient) => {
    setStack(stack => [ ingredient, ...stack ]);
  }
  return (
      <ul>
        {availableIngredients.map((ingredient, index) => (
            <li key={index} style={{ backgroundColor: ingredient.color}}>
              {ingredient.name}
              <button onClick={() => HandleClickAdd(ingredient)}>+</button>
            </li>
        ))}
      </ul>
    )
};

export default IngredientList;