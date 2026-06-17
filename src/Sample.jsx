import React, { useState } from "react";

export const Sample = () => {

  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <h1>Sample Component</h1>
      <p>This is a simple sample component.</p>
      <p>Count: {count}</p>
      <input type="button" value="Click Me" onClick={handleClick} />
    </div>
  );
};
