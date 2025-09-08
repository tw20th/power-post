// ---- 既存（モバイルバッテリー）互換 -------------------------
export const extractCapacity = (text: string): number | null => {
  const m = text.match(/([\d,]{3,7})\s?mAh/i);
  if (!m) return null;
  return parseInt(m[1].replace(/,/g, ""), 10);
};

export const extractOutputPower = (text: string): number | null => {
  const match =
    text.match(/最大\s?(\d{1,3}(?:\.\d{1,2})?)\s?W/i) ||
    text.match(/MAX\s?(\d{1,3}(?:\.\d{1,2})?)\s?W/i) ||
    text.match(/(\d{2,3})\s?W(?!h)/i); // "65W PD" 等
  const value = match?.[1];
  return value ? parseFloat(value) : null;
};

export const extractWeight = (text: string): number | null => {
  const match = text.match(/約?\s?(\d{2,4})\s?g/i);
  return match ? parseInt(match[1], 10) : null;
};

export const checkTypeC = (text: string): boolean =>
  /USB[-\s]?C|Type[-\s]?C/i.test(text);

export const extractShortTitle = (fullTitle: string): string =>
  fullTitle.split("/")[0].split("（")[0].trim();

// ---- ポータブル電源向け 追加 -------------------------------
export const extractCapacityWh = (text: string): number | null => {
  // 例: 1024Wh / 1.2kWh / 1kWh
  const mWh = text.match(/\b(\d{3,5})\s?Wh\b/i);
  if (mWh) return parseInt(mWh[1], 10);

  const mkWh = text.match(/\b(\d+(?:\.\d+)?)\s?kWh\b/i);
  if (mkWh) return Math.round(parseFloat(mkWh[1]) * 1000);
  return null;
};

export const extractAcOutputW = (text: string): number | null => {
  // 例: 定格1500W / AC出力 2000W / 瞬間最大(サージ)は別で取る
  const m =
    text.match(/定格\s?(\d{3,4})\s?W/i) ||
    text.match(/AC[^\d]{0,6}(\d{3,4})\s?W/i) ||
    text.match(/\b(\d{3,4})\s?W\b(?!h)/i);
  return m ? parseInt(m[1], 10) : null;
};

export const extractSurgeW = (text: string): number | null => {
  const m =
    text.match(/(瞬間最大|サージ)[^\d]{0,6}(\d{3,4})\s?W/i) ||
    text.match(/surge[^\d]{0,6}(\d{3,4})\s?w/i);
  return m ? parseInt(m[2] ?? m[1], 10) : null;
};

export const extractPdMaxW = (text: string): number | null => {
  const m =
    text.match(/PD\s?(\d{2,3})\s?W/i) ||
    text.match(/USB[-\s]?C[^0-9]{0,6}(\d{2,3})\s?W/i);
  return m ? parseInt(m[1], 10) : null;
};

export const extractWeightKg = (text: string): number | null => {
  const mk = text.match(/約?\s?(\d+(?:\.\d+)?)\s?kg/i);
  if (mk) return parseFloat(mk[1]);
  // g しか無い場合は kg に変換
  const mg = text.match(/約?\s?(\d{3,5})\s?g/i);
  if (mg) return Math.round(parseInt(mg[1], 10)) / 1000;
  return null;
};

export const detectBatteryType = (
  text: string,
): ("LiFePO4" | "LFP" | "NCM" | "Other") | null => {
  if (/LiFePO4|LFP/i.test(text)) return "LiFePO4";
  if (/NCM/i.test(text)) return "NCM";
  return /バッテリー|セル/i.test(text) ? "Other" : null;
};

export const detectMppt = (text: string): boolean => /MPPT/i.test(text);
