

const BurgerStack = ({stack, setStack}) => {
  const HandleClickRemove = (index) => {
    setStack(stace => stack.toSpliced(index, 1));
  }



  return <>
    <ul>
      {stack.map((ingredient, index) => (
              <li key={index} style={{ backgroundColor: ingredient.color}} >
                {ingredient.name}
                <button onClick={() => HandleClickRemove(index)}>X</button>
              </li>
          ))}
    </ul>
  </>
};

export default BurgerStack;