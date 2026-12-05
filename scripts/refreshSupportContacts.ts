import fs from 'node:fs';
import path from 'node:path';

type SourceConfig = {
  key: string;
  label: string;
  url: string;
};

const SOURCES: SourceConfig[] = [
  { key: 'India-National', label: 'Govt of India Agriculture Contact', url: 'https://agricoop.gov.in/en/contact-us' },
  { key: 'Karnataka', label: 'Karnataka Agriculture Department', url: 'https://raitamitra.karnataka.gov.in/english' },
  { key: 'Maharashtra', label: 'Maharashtra Agriculture Contact', url: 'https://krishi.maharashtra.gov.in/1013/Contact-Us' },
  { key: 'Telangana', label: 'Telangana Agriculture Department', url: 'https://agri.telangana.gov.in/' },
  { key: 'Andhra-Pradesh', label: 'Andhra Pradesh Agriculture Department', url: 'https://agri.ap.gov.in/' },
  { key: 'Tamil-Nadu', label: 'Tamil Nadu Government Portal', url: 'https://www.tn.gov.in/' }
];

type RefreshRow = {
  key: string;
  label: string;
  url: string;
  fetched: boolean;
  status: string;
  phones: string[];
  emails: string[];
  extractedAt: string;
};

const phoneRegex = /(?:\+?91[-\s]?)?(?:\d{3,5}[-\s]?){2,4}\d{2,4}/g;
const emailRegex = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

async function scanSource(source: SourceConfig): Promise<RefreshRow> {
  const extractedAt = new Date().toISOString();
  try {
    const response = await fetch(source.url, {
      headers: {
        'User-Agent': 'KRISHIRAKSHAK-AI Support Contact Refresher'
      }
    });

    if (!response.ok) {
      return {
        key: source.key,
        label: source.label,
        url: source.url,
        fetched: false,
        status: `HTTP ${response.status}`,
        phones: [],
        emails: [],
        extractedAt
      };
    }

    const html = await response.text();

    const phones = Array.from(new Set((html.match(phoneRegex) || []).map((value) => value.trim()))).slice(0, 15);
    const emails = Array.from(new Set((html.match(emailRegex) || []).map((value) => value.trim().toLowerCase()))).slice(0, 15);

    return {
      key: source.key,
      label: source.label,
      url: source.url,
      fetched: true,
      status: 'ok',
      phones,
      emails,
      extractedAt
    };
  } catch (error: any) {
    return {
      key: source.key,
      label: source.label,
      url: source.url,
      fetched: false,
      status: error?.message || 'fetch_error',
      phones: [],
      emails: [],
      extractedAt
    };
  }
}

async function main() {
  const rows = await Promise.all(SOURCES.map((source) => scanSource(source)));

  const outputDir = path.join(process.cwd(), 'metadata');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, 'support-contact-refresh-report.json');
  fs.writeFileSync(outputPath, JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2), 'utf-8');

  console.log(`Support contact refresh report written to ${outputPath}`);
  rows.forEach((row) => {
    console.log(`- ${row.key}: ${row.status} | phones=${row.phones.length} emails=${row.emails.length}`);
  });
}

main();
