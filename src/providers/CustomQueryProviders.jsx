import React, { createContext, useState } from "react";

export const CustomQueryContext = createContext(null);

const CustomQueryProvider = ({ client, children }) => {
  const [data, setData] = useState(null);
  const [cache, setCache] = useState(new Map());

  return (
    <CustomQueryContext.Provider value={{ data, setData, cache, setCache }}>
      {children}
    </CustomQueryContext.Provider>
  );
};

export default CustomQueryProvider;
