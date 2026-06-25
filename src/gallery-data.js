const mediaModules = import.meta.glob("./assets/gallery/**/*.{jpg,png,mp4}", { eager: true, import: "default", query: "?url" });

const extensionFromPath = (path) => path.split(".").pop().toLowerCase();
const titleFromPath = (path) => decodeURIComponent(path.split("/").pop().replace(/\.[^.]+$/, ""));
const categoryFromPath = (path) => decodeURIComponent(path.split("/").at(-2));

const categoryMeta = {
  AIGC: { time: "2025 — 2026", background: "以产品为基础进行 AI 场景与氛围探索，服务概念验证和视觉方向延展。", tools: "ComfyUI / Midjourney / Photoshop" },
  产品视频: { time: "2023 — 2026", background: "围绕运动服饰产品完成上市传播与内容发布的动态视觉制作。", tools: "C4D / Octane / After Effects" },
  卖点动态: { time: "2023 — 2026", background: "将面料与功能卖点转译为易理解的动态视觉语言。", tools: "C4D / Octane / After Effects" },
  场景渲染: { time: "2022 — 2026", background: "以真实空间、材质与光线建立产品的使用情境和质感表达。", tools: "C4D / Octane / Photoshop" },
  活动KV: { time: "2021 — 2022", background: "面向品牌大促与节点营销，建立高识别度的活动主视觉。", tools: "Photoshop / Illustrator / After Effects" },
  电商详情: { time: "2019 — 2022", background: "围绕产品信息层级与功能卖点，组织电商详情页的视觉表达。", tools: "Photoshop / C4D / Octane" },
};

export const galleryWorks = Object.entries(mediaModules)
  .map(([path, src]) => {
    const media = extensionFromPath(path) === "mp4" ? "video" : "image";
    const category = categoryFromPath(path);
    return { id: path, title: titleFromPath(path), category, media, src, previewSrc: media === "video" ? `${src}#t=0.001` : src, tags: [], description: "", ...categoryMeta[category] };
  })
  .sort((a, b) => a.category.localeCompare(b.category, "zh-CN") || a.title.localeCompare(b.title, "zh-CN"));

export const galleryCategories = [...new Set(galleryWorks.map((work) => work.category))];
