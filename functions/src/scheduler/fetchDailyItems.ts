import { getRakutenItemsAndSave } from "../utils/fetchRakutenLogic";

export const runFetchDailyItems = async () => {
  await getRakutenItemsAndSave({
    keywords: [
      "ポータブル電源",
      "power station",
      "1000Wh",
      "1500W 定格",
      "キャンプ 電源",
    ],
    maxPages: 6,
  });
};
