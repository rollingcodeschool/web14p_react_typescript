import { type FastFood } from "../types/types.ts";

const url = "https://devsapihub.com/api-fast-food";

export const getFastFood = async (): Promise<FastFood[] | void> => {
  try {
    const resp = await fetch(url);
    const data = await resp.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

//export{getFastFood  }
