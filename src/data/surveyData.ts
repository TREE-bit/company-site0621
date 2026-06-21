import type { ConstructionCategory, SelectOption } from "@/types/survey";

export const reporterOptions: SelectOption[] = [
  { value: "zhang_san", label: "张三" },
  { value: "li_si", label: "李四" },
  { value: "wang_wu", label: "王五" },
  { value: "zhao_liu", label: "赵六" },
];

export const weatherOptions: SelectOption[] = [
  { value: "sunny", label: "晴" },
  { value: "cloudy", label: "多云" },
  { value: "overcast", label: "阴" },
  { value: "rainy", label: "雨" },
  { value: "snowy", label: "雪" },
  { value: "windy", label: "大风" },
];

export const constructionCategories: ConstructionCategory[] = [
  {
    id: "foundation",
    name: "基础工程",
    contents: [
      { value: "excavation", label: "土方开挖" },
      { value: "pile_driving", label: "桩基施工" },
      { value: "waterproof", label: "基础防水" },
    ],
  },
  {
    id: "structure",
    name: "主体结构",
    contents: [
      { value: "rebar", label: "钢筋绑扎" },
      { value: "formwork", label: "模板安装" },
      { value: "concrete", label: "混凝土浇筑" },
    ],
  },
  {
    id: "decoration",
    name: "装饰装修",
    contents: [
      { value: "plaster", label: "抹灰工程" },
      { value: "tiling", label: "贴砖工程" },
      { value: "painting", label: "涂料工程" },
    ],
  },
  {
    id: "mep",
    name: "机电安装",
    contents: [
      { value: "electrical", label: "电气布线" },
      { value: "plumbing", label: "给排水安装" },
      { value: "hvac", label: "暖通安装" },
    ],
  },
];
