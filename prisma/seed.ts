import { PrismaClient } from '@prisma/client';
import { parse } from 'csv-parse/sync';
import { readFileSync } from 'fs';
import { join } from 'path';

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

async function main() {
  const csvPath = join(process.cwd(), 'data', 'micro-majors.csv');
  const fileContent = readFileSync(csvPath, 'utf-8');

  const records: string[][] = parse(fileContent, {
    relax_column_count: true,
    skip_empty_lines: false,
  });

  const dataRows = records.filter((row) => {
    const idx = row[0]?.trim();
    return idx && /^\d+$/.test(idx);
  });

  console.log(`解析到 ${dataRows.length} 条微专业数据`);

  await prisma.microMajor.deleteMany();
  await prisma.college.deleteMany();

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

  const collegeEntries = Array.from(collegeMap.entries());
  for (const [collegeName, collegeId] of collegeEntries) {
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
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
