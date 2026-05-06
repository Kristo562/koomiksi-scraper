import * as cheerio from "cheerio";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

const comicUrl = "https://poorlydrawnlines.com/comic/";

type ComicResult = {
  source: string;
  title: string;
  imageUrl: string;
  scrapedAt: string;
};

async function scrapeComic(): Promise<ComicResult> {
  console.log("Scrapin koomiksit lehelt:");
  console.log(comicUrl);

  const response = await fetch(comicUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 koomiksi-scraper/1.0"
    }
  });

  if (!response.ok) {
    throw new Error(`Lehe laadimine ebaõnnestus: ${response.status} ${response.statusText}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  const title =
    $("meta[property='og:title']").attr("content")?.trim() ||
    $("title").text().trim() ||
    "Pealkiri puudub";

  const imageUrl =
    $("meta[property='og:image']").attr("content")?.trim() ||
    $("article img").first().attr("src")?.trim() ||
    $("img").first().attr("src")?.trim() ||
    "Pildi linki ei leitud";

  return {
    source: comicUrl,
    title,
    imageUrl,
    scrapedAt: new Date().toISOString()
  };
}

async function saveResult(result: ComicResult): Promise<void> {
  await mkdir("output", { recursive: true });

  const filePath = path.join("output", "comic.json");
  await writeFile(filePath, JSON.stringify(result, null, 2), "utf-8");

  console.log("Valmis!");
  console.log("Tulemus salvestati faili:", filePath);
  console.log(result);
}

async function main(): Promise<void> {
  const result = await scrapeComic();
  await saveResult(result);
}

main().catch((error: unknown) => {
  console.error("Tekkis viga:");

  if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error(error);
  }

  process.exitCode = 1;
});
