#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-hrm",
  "title": "AI HRM - Compile HR profiles, onboarding, and people reports | Tổng hợp hồ sơ và báo cáo nhân sự",
  "description": "Compile HR profiles, onboarding, and people reports. Tổng hợp hồ sơ và báo cáo nhân sự. Target: HR Departments / Phòng nhân sự.",
  "prompts": [
    "Khi cần lập báo cáo nhân sự tháng/quý với các chỉ số cốt lõi: Headcount, Turnover Rate, Absenteeism Rate, Time-to-Hire",
    "Khi cần thiết kế lộ trình onboarding 30-60-90 ngày cho nhân sự mới hoặc cấp quản lý mới nhận việc",
    "Khi cần tổng hợp, chuẩn hóa và phân loại kết quả đánh giá hiệu suất KPI/OKR theo phòng ban hoặc toàn công ty"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
