import { PrismaClient } from '@prisma/client';
import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { parse } from 'csv-parse/sync';

const prisma = new PrismaClient();

function extractKeywords(majorName: string, courses: string[]): string[] {
  const keywords: string[] = [];
  if (majorName.includes('AI') || majorName.includes('人工智能') || majorName.includes('智能') || majorName.includes('AIGC')) keywords.push('AI');
  if (majorName.includes('大数据') || majorName.includes('数据')) keywords.push('大数据');
  if (majorName.includes('设计') || majorName.includes('艺术')) keywords.push('设计');
  if (majorName.includes('电商') || majorName.includes('商务')) keywords.push('电商');
  if (majorName.includes('制造') || majorName.includes('智造')) keywords.push('制造');
  if (majorName.includes('健康') || majorName.includes('营养')) keywords.push('健康');
  if (majorName.includes('无人机')) keywords.push('无人机');
  if (majorName.includes('跨境')) keywords.push('跨境');
  if (majorName.includes('景观') || majorName.includes('人居')) keywords.push('数字景观');
  if (majorName.includes('数学')) keywords.push('数学');
  if (majorName.includes('针灸') || majorName.includes('推拿') || majorName.includes('健身')) keywords.push('中医');
  if (majorName.includes('新能源') || majorName.includes('电能')) keywords.push('新能源');
  if (majorName.includes('数媒') || majorName.includes('数字媒体')) keywords.push('数媒');
  if (keywords.length === 0) keywords.push('跨学科');
  if (courses.length > 0) keywords.push('实战驱动');
  return keywords.slice(0, 3);
}

function parseCourses(raw: string): string[] {
  if (!raw) return [];
  return raw
    .split(/[、，,；\n]/)
    .map((c: string) => c.trim().replace(/^["《]+|["》]+$/g, '').trim())
    .filter((c: string) => c.length > 0 && c.length < 50);
}

interface SeedMajor {
  college_name: string;
  major_name: string;
  director: string;
  introduction: string;
  objectives: string;
  courses: string[];
  target_audience: string;
  contact_person: string;
  contact_info: string;
  enrollment_channel: string;
}

const FALLBACK_MAJORS: SeedMajor[] = [
  {
    college_name: '计算机学院',
    major_name: '人工智能应用开发',
    director: '张明',
    introduction: '本微专业聚焦人工智能核心技术与产业应用，涵盖机器学习、深度学习、自然语言处理等前沿领域，培养学生具备AI系统设计与开发能力。',
    objectives: '培养掌握AI核心算法、能独立完成智能应用开发的复合型人才，使学生具备从数据采集、模型训练到应用部署的全链路能力。',
    courses: ['机器学习基础', '深度学习与PyTorch', '自然语言处理', '计算机视觉', 'AI项目实战'],
    target_audience: '本科二年级及以上，理工科背景',
    contact_person: '李老师',
    contact_info: 'VX: ai_lab_2024',
    enrollment_channel: 'QQ群号：12345678',
  },
  {
    college_name: '计算机学院',
    major_name: '大数据与云计算',
    director: '王强',
    introduction: '面向数据驱动时代，系统学习大数据采集、存储、计算与可视化全栈技术，掌握Hadoop/Spark生态与云原生架构。',
    objectives: '培养具备大数据平台搭建、数据治理与云上部署能力的工程型人才，能够独立完成企业级数据管道的设计与实施。',
    courses: ['大数据技术原理', '分布式计算Spark', '数据仓库与湖仓一体', '云原生架构实践', '数据可视化'],
    target_audience: '本科二年级及以上，计算机相关专业',
    contact_person: '赵老师',
    contact_info: 'VX: bigdata_hub',
    enrollment_channel: '官网报名入口',
  },
  {
    college_name: '包装设计艺术学院',
    major_name: '生成式人工智能（AIGC）数字艺术设计',
    director: '周飞碟',
    introduction: '探索AIGC技术驱动的数字艺术创作，涵盖AI绘画、交互装置、数据可视化与数字影像等前沿领域，让想象力在AI加持下变为现实。',
    objectives: '培养能与AI协同创作的数字艺术设计师，掌握AIGC工具链，具备数字交互艺术、数据可视化及数字影像的创作能力。',
    courses: ['生成式人工智能（AIGC）导论', '设计思维与表达', 'AIGC织物设计', 'AIGC交互艺术设计', '数字互动图形设计', '数据可视化设计', 'AIGC数字影像艺术', 'AIGC艺术作品与策展'],
    target_audience: '本科二年级及以上，不限专业',
    contact_person: '胡老师',
    contact_info: '19083073250（微信同号）',
    enrollment_channel: 'QQ群号：868118793',
  },
  {
    college_name: '电气与信息工程学院',
    major_name: '智能制造与工业互联网',
    director: '陈建国',
    introduction: '聚焦工业4.0核心技术，学习智能制造系统、工业物联网、数字孪生与智能产线优化，培养面向未来工厂的工程人才。',
    objectives: '培养掌握智能制造全栈技术、能进行工业互联网系统设计与实施的复合型工程师，具备数字孪生建模与智能产线优化能力。',
    courses: ['智能制造概论', '工业物联网技术', '数字孪生与仿真', '智能产线优化', '工业互联网项目实战'],
    target_audience: '本科二年级及以上，工科背景',
    contact_person: '刘老师',
    contact_info: 'VX: smart_mfg_2024',
    enrollment_channel: '教务系统选课',
  },
  {
    college_name: '经济与管理学院',
    major_name: '跨境电商运营与数据分析',
    director: '林小燕',
    introduction: '面向全球化电商趋势，系统学习跨境平台运营、国际物流、海外营销与数据驱动决策，培养具有国际视野的电商运营人才。',
    objectives: '培养具备跨境全链路运营能力、能通过数据分析优化商业决策的实战型人才，掌握主流跨境电商平台的运营策略。',
    courses: ['跨境电商概论', '国际物流与供应链', '海外社媒营销', '数据驱动运营', '跨境实战项目'],
    target_audience: '本科二年级及以上，商科或外语背景优先',
    contact_person: '吴老师',
    contact_info: 'VX: crossborder_edu',
    enrollment_channel: '学院官网报名',
  },
];

async function seedFromCSV(): Promise<number> {
  const csvPath = join(process.cwd(), 'data', 'micro-majors.csv');
  if (!existsSync(csvPath)) return 0;

  const fileContent = readFileSync(csvPath, 'utf-8');
  const records: string[][] = parse(fileContent, {
    relax_column_count: true,
    skip_empty_lines: false,
  });

  const dataRows = records.filter((row) => {
    const idx = row[0]?.trim();
    return idx && /^\d+$/.test(idx);
  });

  if (dataRows.length === 0) return 0;

  console.log(`CSV 解析到 ${dataRows.length} 条微专业数据`);

  const collegeMap = new Map<string, string>();
  let collegeIndex = 1;

  for (const row of dataRows) {
    const collegeName = row[1]?.trim();
    if (collegeName && !collegeMap.has(collegeName)) {
      const collegeId = `col_${String(collegeIndex).padStart(2, '0')}`;
      collegeMap.set(collegeName, collegeId);
      collegeIndex++;
    }
  }

  for (const [collegeName, collegeId] of Array.from(collegeMap.entries())) {
    await prisma.college.create({
      data: { college_id: collegeId, college_name: collegeName },
    });
  }
  console.log(`写入 ${collegeMap.size} 个学院`);

  let majorIndex = 1;
  for (const row of dataRows) {
    const collegeName = row[1]?.trim() || '';
    const majorName = row[2]?.trim() || '';
    const director = row[3]?.trim() || '';
    const introduction = row[4]?.trim() || '';
    const objectives = row[5]?.trim() || '';
    const coursesRaw = row[6]?.trim() || '';
    const targetAudience = row[7]?.trim() || '';
    const contactPerson = row[8]?.trim() || '';
    const contactInfo = row[9]?.trim() || '';
    const enrollmentChannel = row[10]?.trim() || '';

    const courses = parseCourses(coursesRaw);
    const keywords = extractKeywords(majorName, courses);
    const majorId = `mj_${String(majorIndex).padStart(3, '0')}`;
    majorIndex++;

    await prisma.microMajor.create({
      data: {
        major_id: majorId,
        college_name: collegeName,
        major_name: majorName,
        director,
        introduction,
        objectives,
        courses: JSON.stringify(courses),
        target_audience: targetAudience,
        contact_person: contactPerson,
        contact_info: contactInfo,
        enrollment_channel: enrollmentChannel,
        keywords: JSON.stringify(keywords),
      },
    });
  }
  console.log(`写入 ${dataRows.length} 条微专业记录`);
  return dataRows.length;
}

async function seedFromFallback(): Promise<number> {
  const collegeMap = new Map<string, string>();
  let collegeIndex = 1;

  for (const major of FALLBACK_MAJORS) {
    if (!collegeMap.has(major.college_name)) {
      const collegeId = `col_${String(collegeIndex).padStart(2, '0')}`;
      collegeMap.set(major.college_name, collegeId);
      collegeIndex++;
    }
  }

  for (const [collegeName, collegeId] of Array.from(collegeMap.entries())) {
    await prisma.college.create({
      data: { college_id: collegeId, college_name: collegeName },
    });
  }
  console.log(`写入 ${collegeMap.size} 个学院 (fallback)`);

  let majorIndex = 1;
  for (const major of FALLBACK_MAJORS) {
    const keywords = extractKeywords(major.major_name, major.courses);
    const majorId = `mj_${String(majorIndex).padStart(3, '0')}`;
    majorIndex++;

    await prisma.microMajor.create({
      data: {
        major_id: majorId,
        college_name: major.college_name,
        major_name: major.major_name,
        director: major.director,
        introduction: major.introduction,
        objectives: major.objectives,
        courses: JSON.stringify(major.courses),
        target_audience: major.target_audience,
        contact_person: major.contact_person,
        contact_info: major.contact_info,
        enrollment_channel: major.enrollment_channel,
        keywords: JSON.stringify(keywords),
      },
    });
  }
  console.log(`写入 ${FALLBACK_MAJORS.length} 条微专业记录 (fallback)`);
  return FALLBACK_MAJORS.length;
}

async function main() {
  await prisma.microMajor.deleteMany();
  await prisma.college.deleteMany();

  const count = await seedFromCSV();
  if (count === 0) {
    console.log('未找到 CSV 数据文件，使用内置 fallback 数据');
    await seedFromFallback();
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
