import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..'); // d:/Learning
const PUBLIC_DATA = path.resolve(__dirname, '../public/data');

const COURSES = [
  { id: 'CS164', name: 'Programming Languages and Compilers', color: '#10b981', icon: '🖥️' },
  { id: 'CS186', name: 'Introduction to Database Systems', color: '#3b82f6', icon: '💾' },
  { id: 'Neuroscience61', name: 'Introduction to Neuroscience', color: '#8b5cf6', icon: '🧠' },
];

function countStars(str) {
  // Count ⭐ characters (each is a multi-byte Unicode char)
  return (str.match(/⭐/g) || []).length;
}

function parseLectureFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const filename = path.basename(filePath, '.md');

  // Extract lecture number(s) from filename: lecture-01, lecture-02-03, etc.
  const numMatch = filename.match(/lecture-(\d+)/);
  const number = numMatch ? parseInt(numMatch[1]) : 0;

  // Extract title from H1: "# Lecture 1: SQL I" or "# Lecture 7 & 8: Bottom-Up Parsing"
  const h1Match = content.match(/^#\s+(.+)$/m);
  let title = filename;
  if (h1Match) {
    // Remove "Lecture X:" prefix variations
    title = h1Match[1]
      .replace(/^Lecture\s+[\d&\s-]+(?:\s*[-:]\s*)?/, '')
      .trim() || h1Match[1].trim();
  }

  // Extract metadata: > 日期: 2026-02-03 | 难度: ⭐⭐ | 状态: ✅ 已完成
  const metaMatch = content.match(/>\s*日期:\s*(\S+)\s*\|\s*难度:\s*([^|]+)\|\s*状态:\s*(.+?)(?:\n|$)/);
  const date = metaMatch ? metaMatch[1] : '';
  const difficulty = metaMatch ? countStars(metaMatch[2]) : 3;
  const statusRaw = metaMatch ? metaMatch[3].trim() : '';
  // Normalize status
  let status = 'unknown';
  if (statusRaw.includes('已完成') || statusRaw.includes('completed')) status = 'completed';
  else if (statusRaw.includes('学习中') || statusRaw.includes('in_progress')) status = 'in_progress';
  else if (statusRaw.includes('复习') || statusRaw.includes('review')) status = 'needs_review';

  // Extract concept headings: ### 1. Chinese Name / English Name
  const concepts = [];
  const conceptRegex = /^###\s+\d+\.\s+(.+)$/gm;
  let match;
  while ((match = conceptRegex.exec(content)) !== null) {
    const raw = match[1].trim();
    // Split on " / " to get Chinese and English names
    const parts = raw.split(/\s*\/\s*/);
    concepts.push({
      name: raw,
      english: parts.length > 1 ? parts[1].trim() : raw,
      chinese: parts.length > 1 ? parts[0].trim() : '',
    });
  }

  // Extract [[concept]] links from 关联知识点 lines
  const relations = [];
  const relLineRegex = /关联知识点[^：]*：(.+)/g;
  while ((match = relLineRegex.exec(content)) !== null) {
    const line = match[1];
    const linkRegex = /\[\[(.+?)\]\]/g;
    const lineLinks = [];
    let linkMatch;
    while ((linkMatch = linkRegex.exec(line)) !== null) {
      lineLinks.push(linkMatch[1].trim());
    }
    if (lineLinks.length > 0) {
      relations.push(lineLinks);
    }
  }

  return {
    id: filename,
    number,
    title,
    date,
    difficulty,
    status,
    file: path.basename(filePath),
    concepts,
    relations, // array of arrays: each inner array is co-occurring concepts
  };
}

function buildKnowledgeGraph(coursesData) {
  const nodes = new Map(); // id -> node
  const edgeSet = new Set(); // "source->target" dedup
  const edges = [];

  for (const course of coursesData) {
    for (const lecture of course.lectures) {
      // Add concept nodes
      for (const concept of lecture.concepts) {
        const nodeId = concept.name;
        if (!nodes.has(nodeId)) {
          nodes.set(nodeId, {
            id: nodeId,
            label: concept.english || concept.name,
            fullLabel: concept.name,
            course: course.id,
            courseColor: course.color,
            lectures: [lecture.id],
          });
        } else {
          const existing = nodes.get(nodeId);
          if (!existing.lectures.includes(lecture.id)) {
            existing.lectures.push(lecture.id);
          }
        }
      }

      // Add edges from co-occurring [[concept]] links
      for (const group of lecture.relations) {
        // Each group is concepts that appeared on the same 关联知识点 line
        // Create edges between all pairs
        for (let i = 0; i < group.length; i++) {
          for (let j = i + 1; j < group.length; j++) {
            const a = group[i];
            const b = group[j];
            const key = [a, b].sort().join('->');
            if (!edgeSet.has(key)) {
              edgeSet.add(key);
              edges.push({ source: a, target: b });
            }
          }
        }

        // Also link [[concept]] references to matching concept headings
        for (const ref of group) {
          // Find if any concept heading matches this reference
          for (const concept of lecture.concepts) {
            if (concept.name.includes(ref) || ref.includes(concept.english) ||
                (concept.chinese && ref.includes(concept.chinese))) {
              const key = [ref, concept.name].sort().join('->');
              if (!edgeSet.has(key) && ref !== concept.name) {
                edgeSet.add(key);
                edges.push({ source: ref, target: concept.name });
              }
            }
          }
        }
      }

      // Connect consecutive concepts within the same lecture (topic flow)
      for (let i = 0; i < lecture.concepts.length - 1; i++) {
        const a = lecture.concepts[i].name;
        const b = lecture.concepts[i + 1].name;
        const key = [a, b].sort().join('->');
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edges.push({ source: a, target: b, type: 'sequence' });
        }
      }
    }
  }

  // Also add [[concept]] references as nodes if they don't exist
  for (const edge of edges) {
    for (const id of [edge.source, edge.target]) {
      if (!nodes.has(id)) {
        // Try to find which course this reference belongs to
        let ownerCourse = null;
        for (const course of coursesData) {
          for (const lecture of course.lectures) {
            for (const group of lecture.relations) {
              if (group.includes(id)) {
                ownerCourse = course;
                break;
              }
            }
            if (ownerCourse) break;
          }
          if (ownerCourse) break;
        }
        nodes.set(id, {
          id,
          label: id,
          fullLabel: id,
          course: ownerCourse?.id || 'unknown',
          courseColor: ownerCourse?.color || '#999',
          lectures: [],
        });
      }
    }
  }

  // Filter out edges where both nodes don't exist
  const validEdges = edges.filter(e => nodes.has(e.source) && nodes.has(e.target));

  return {
    nodes: Array.from(nodes.values()),
    links: validEdges,
  };
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.cpSync(src, dest, { recursive: true });
}

function main() {
  console.log('Building site data...');
  const start = Date.now();

  // Clean output directory
  if (fs.existsSync(PUBLIC_DATA)) {
    fs.rmSync(PUBLIC_DATA, { recursive: true });
  }
  fs.mkdirSync(PUBLIC_DATA, { recursive: true });

  const coursesData = [];

  for (const course of COURSES) {
    const notesDir = path.join(ROOT, course.id, 'notes');
    if (!fs.existsSync(notesDir)) {
      console.warn(`  Skipping ${course.id}: notes directory not found`);
      continue;
    }

    console.log(`  Processing ${course.id}...`);

    // Create output directories
    const destLecturesDir = path.join(PUBLIC_DATA, course.id, 'lectures');
    const destImagesDir = path.join(PUBLIC_DATA, course.id, 'images');
    fs.mkdirSync(destLecturesDir, { recursive: true });

    // Copy markdown files
    const mdFiles = fs.readdirSync(notesDir).filter(f => f.endsWith('.md'));
    for (const mdFile of mdFiles) {
      fs.copyFileSync(
        path.join(notesDir, mdFile),
        path.join(destLecturesDir, mdFile)
      );
    }

    // Copy images directory
    const imagesDir = path.join(notesDir, 'images');
    if (fs.existsSync(imagesDir)) {
      console.log(`    Copying images...`);
      copyDir(imagesDir, destImagesDir);
    }

    // Parse lecture files
    const lectureFiles = mdFiles
      .filter(f => f.startsWith('lecture-'))
      .sort();

    const lectures = lectureFiles.map(f => parseLectureFile(path.join(notesDir, f)));
    lectures.sort((a, b) => a.number - b.number);

    // Count completed
    const completed = lectures.filter(l => l.status === 'completed').length;

    coursesData.push({
      ...course,
      lectureCount: lectures.length,
      completedCount: completed,
      lectures: lectures.map(l => ({
        id: l.id,
        number: l.number,
        title: l.title,
        date: l.date,
        difficulty: l.difficulty,
        status: l.status,
        file: l.file,
      })),
      // Keep full lecture data for graph building
      _fullLectures: lectures,
    });
  }

  // Build knowledge graph
  console.log('  Building knowledge graph...');
  const graph = buildKnowledgeGraph(
    coursesData.map(c => ({ ...c, lectures: c._fullLectures }))
  );

  // Write courses.json (without internal _fullLectures)
  const coursesOutput = coursesData.map(({ _fullLectures, ...rest }) => rest);
  fs.writeFileSync(
    path.join(PUBLIC_DATA, 'courses.json'),
    JSON.stringify({ courses: coursesOutput }, null, 2)
  );

  // Write graph.json
  fs.writeFileSync(
    path.join(PUBLIC_DATA, 'graph.json'),
    JSON.stringify(graph, null, 2)
  );

  const elapsed = Date.now() - start;
  console.log(`\nDone in ${elapsed}ms`);
  console.log(`  Courses: ${coursesData.length}`);
  console.log(`  Lectures: ${coursesData.reduce((s, c) => s + c.lectureCount, 0)}`);
  console.log(`  Graph: ${graph.nodes.length} nodes, ${graph.links.length} edges`);
}

main();
