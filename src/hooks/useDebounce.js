// debounde implement in js
//   function searchEvent(query){
//     console.log("Searching... ", query);
//   }

import { useEffect, useState } from "react";

//   function debounce(fun, delay){
//     let timer;
//     return (...args) => { // rest operator
//       clearTimeout(timer);
//       timer = setTimeout(() => {
//         fun(...args);  // spread operator
//       }, delay)
//     }
//   }  
//   const debouncedSearch = debounce(searchEvent, 350);
//   debouncedSearch("r");
//   debouncedSearch("re");
//   debouncedSearch("rea");
//   debouncedSearch("reac");
//   debouncedSearch("react");

  // searchEvent("r");
  // searchEvent("re");
  // searchEvent("rea");
  // searchEvent("reac");
  // searchEvent("react");


export function useDebounce(value, delay = 350){
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay)

    return () => {
      clearTimeout(timer);
    }
  }, [value, delay]);

  return debouncedValue;
}