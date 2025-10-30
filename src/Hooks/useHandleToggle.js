import { useState } from "react";

const useToggle = () => {
  const [toggle, setToggle] = useState(1);

  const handleToggle = (value) => {
    setToggle(value);
  };

  return { toggle, handleToggle };
};

export default useToggle;
