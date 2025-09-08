import type { FilterRule } from "../utils/applyFilterRules";

export const itemFilterRules: FilterRule[] = [
  {
    label: "停電対策（大容量 1,000Wh~）",
    conditions: [{ field: "capacityWh", operator: ">=", value: 1000 }],
    tags: ["大容量", "停電対策"],
  },
  {
    label: "冷蔵庫OK（定格1500W~）",
    conditions: [{ field: "acOutputW", operator: ">=", value: 1500 }],
    tags: ["電子レンジOK", "冷蔵庫OK"],
  },
  {
    label: "軽量モデル（~8kg）",
    conditions: [{ field: "weightKg", operator: "<=", value: 8 }],
    tags: ["軽量", "キャンプ"],
  },
  {
    label: "USB-C PD 100W対応",
    conditions: [{ field: "pdMaxW", operator: ">=", value: 100 }],
    tags: ["USB-C急速"],
  },
  {
    label: "長寿命バッテリー（LFP）",
    conditions: [{ field: "batteryType", operator: "==", value: "LiFePO4" }],
    tags: ["LFP", "長寿命"],
  },
  {
    label: "ソーラー充電（MPPT）",
    conditions: [{ field: "mppt", operator: "==", value: true }],
    tags: ["ソーラー充電"],
  },
];
