import { WikiPageMarkupScraper } from './scrapers/wiki-page-markup-scraper.js';
import { fetchWiki } from './scrapers/fetch-wiki.js';
import packageJson from '../package.json' with { type: "json" };
import { GluaApiWriter } from './api-writer/glua-api-writer.js';
import { getWikiPageOutputPaths, writeMergedWikiPageJson } from './scrapers/wiki-page-output.js';
import { writeMetadata } from './utils/metadata.js';
import { Command } from 'commander';
import path from 'path';
import fs from 'fs';
import { setTimeout } from 'node:timers/promises';

async function startScrape() {
  const program = new Command();

  program
    .version(packageJson.version)
    .description('Scrapes the Garry\'s Mod wiki for API information')
    .option('-o, --output <path>', 'The path to the directory where the output json and lua files should be saved', './output')
    .option('-u, --url <url>', 'The pagelist URL of the Garry\'s Mod wiki that holds all pages to scrape', 'https://wiki.facepunch.com/gmod/')
    .option('-c, --customOverrides [path]', 'The path to a directory containing custom overrides for the API')
    .option('-w, --wipe', 'Clean the output directory before scraping', false)
    .parse(process.argv);

  const options = program.opts();

  if (!options.url) {
    console.error('No URL provided');
    process.exit(1);
  }

  const baseDirectory = options.output.replace(/\/$/, '');
  const customDirectory = options.customOverrides?.replace(/\/$/, '') ?? null;
  const baseUrl = options.url.replace(/\/$/, '');
  const writer = new GluaApiWriter(baseDirectory);

  console.log('Collecting all pages...');
  const pageListUrl = `${baseUrl}/~pagelist?format=json`;
  const pageList = await fetchWiki(pageListUrl, 'application/json');
  const pageIndexes: unknown = JSON.parse(pageList.content);
  if (!Array.isArray(pageIndexes) || !pageIndexes.length ||
    !pageIndexes.every((page: unknown) =>
      typeof page === 'object' && page !== null && 'address' in page && typeof page.address === 'string')) {
    throw new Error(`Invalid or empty wiki page list from ${pageListUrl}`);
  }

  if (options.wipe && fs.existsSync(baseDirectory))
    fs.rmSync(baseDirectory, { recursive: true });

  if (!fs.existsSync(baseDirectory))
    fs.mkdirSync(baseDirectory, { recursive: true });

  if (customDirectory !== null) {
    if (!fs.existsSync(customDirectory)) {
      console.error(`Custom overrides directory ${customDirectory} does not exist`);
      process.exit(1);
    }

    const files = fs.readdirSync(customDirectory);

    for (const file of files) {
      const filePath = path.join(customDirectory, file);
      const fileStat = fs.statSync(filePath);

      if (fileStat.isDirectory()) {
        console.warn(`Skipping directory ${file} in custom (not supported)`);
        continue;
      }

      // Besides the prefix helping us discern between overrides and files to copy, it also prevents conflicts with the wiki pages (since none of them start with _)
      if (file.startsWith('_')) {
        fs.copyFileSync(filePath, path.join(baseDirectory, file));
        continue;
      }

      const fileContent = fs.readFileSync(filePath, { encoding: 'utf-8' });
      const pageName = file.replace(/\.lua$/, '');
      writer.addOverride(pageName, fileContent);
    }
  }

  console.log(`Scraping ${pageIndexes.length} wiki pages...`);
  const scrapeStart = performance.now();

  for (const [index, { address }] of pageIndexes.entries()) {
    await setTimeout(100);
    const url = `${baseUrl}/${address}?format=text`;
    const { response, content } = await fetchWiki(url, 'text/plain');
    const pageMarkups = await new WikiPageMarkupScraper(url).getScrapeCallback()(response, content);
    if (pageMarkups.length === 0)
      continue;

    const { luaPath, moduleDirectory, jsonPath } = getWikiPageOutputPaths(baseDirectory, address);
    writer.writePages(pageMarkups, luaPath, index);
    fs.mkdirSync(moduleDirectory, { recursive: true });
    writeMergedWikiPageJson(jsonPath, pageMarkups);
  }

  console.log(`Took ${Math.floor((performance.now() - scrapeStart) / 100) / 10}s!`);

  await writeMetadata(baseUrl, baseDirectory);
  writer.writeToDisk();

  console.log(`Done with scraping! You can find the output in ${baseDirectory}`);
}

startScrape().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
