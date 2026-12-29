import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";
const root = new URL("../dist/", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8");

test("every declared route ships HTML, a canonical, and local image variants", async () => {
  const routes = JSON.parse(await readFile(new URL("../scripts/routes.json", import.meta.url), "utf8"));
  for (const route of routes) {
    const html = await read(`${route.path.slice(1)}index.html`);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route.path);
    assert.ok(html.includes(`https://couturehouse.co${route.path}`), route.path);
    assert.ok(!html.includes('/_vinext/image?'), route.path);
    for (const tag of html.matchAll(/<img\b[^>]*>/g)) {
      const src = tag[0].match(/src="([^"]+)"/)?.[1];
      if (src?.startsWith('/')) await access(new URL(src.slice(1), root));
      for (const variant of (tag[0].match(/srcSet="([^"]+)"/i)?.[1] || '').split(',')) {
        const url = variant.trim().split(' ')[0];
        if (url) await access(new URL(url.slice(1), root));
      }
    }
  }
});
test("both forms expose every submitted field to Netlify detection", async () => {
  const skeleton = await read('__forms.html');
  for (const [file, name, extra] of [
    ['start-a-project/ProjectForm.tsx', 'project-inquiry', ['services','subject']],
    ['salon-website-audit/AuditForm.tsx', 'salon-website-review', ['subject','traffic_source','traffic_medium','campaign','content']],
  ]) {
    const source = await readFile(new URL(`../app/${file}`, import.meta.url), 'utf8');
    const form = skeleton.match(new RegExp(`<form name="${name}"[\\s\\S]+?</form>`))?.[0];
    assert.ok(form, name);
    for (const field of [...source.matchAll(/<(?:input|select|textarea)[^>]*name="([^"]+)"/g)].map(m => m[1]).concat(extra)) {
      assert.ok(form.includes(`name="${field}"`), `${name}: ${field}`);
    }
  }
});
test("static deployment includes redirect and review discovery paths", async () => {
  assert.match(await read('_redirects'), /\/for-brands\/ \/services\/ 301/);
  for (const page of ['index.html', 'services/index.html', 'case-studies/magic-coils/index.html']) assert.ok((await read(page)).includes('href="/salon-website-audit/"'));
  const work = await read('work/index.html');
  assert.ok(work.indexOf('id="websites"') < work.indexOf('id="campaigns"'));
});

test("every page shares its own canonical URL and consistent social copy", async () => {
  const routes = JSON.parse(await readFile(new URL("../scripts/routes.json", import.meta.url), "utf8"));
  const meta = (html, key) => {
    const tag = [...html.matchAll(/<meta\b[^>]*>/g)].find(([tag]) => tag.includes(`property="${key}"`) || tag.includes(`name="${key}"`))?.[0];
    return tag?.match(/content="([^"]*)"/)?.[1];
  };
  for (const { path } of routes) {
    const html = await read(`${path.slice(1)}index.html`);
    assert.equal(meta(html, "og:url"), `https://couturehouse.co${path}`, path);
    assert.ok(meta(html, "og:title"), path);
    assert.equal(meta(html, "twitter:title"), meta(html, "og:title"), path);
    assert.equal(meta(html, "twitter:description"), meta(html, "og:description"), path);
  }
});

test("Magic Coils stays in the portfolio with a local design instead of an external destination", async () => {
  const routes = JSON.parse(await readFile(new URL("../scripts/routes.json", import.meta.url), "utf8"));
  for (const { path } of routes) {
    const html = await read(path.slice(1) + "index.html");
    assert.doesNotMatch(html, /magiccoils\.net/i, path);
    if (["/", "/work/", "/organizations/"].includes(path)) {
      const links = [...html.matchAll(/<a\b[^>]*href="\/case-studies\/magic-coils\/"[^>]*>/g)];
      assert.ok(links.length > 0, path);
      for (const [tag] of links) assert.doesNotMatch(tag, /target="_blank"/, path);
    }
  }
  const page = await read("case-studies/magic-coils/index.html");
  assert.match(page, /href="#storefront-design"/);
  assert.match(page, /id="storefront-design"/);
  assert.match(page, /magic-coils-updated/);
  assert.doesNotMatch(page, /view live website|open the live website|use the live site/i);
  assert.match(await read("case-studies/majestic-contracting/index.html"), /View live website/);
});

test("arts case study has a live destination and both portfolio paths stay current",async()=>{
  for(const slug of ["work","organizations"]){
    const page=await read(slug+"/index.html");
    assert.ok(page.includes('href="/case-studies/emblazon-arts/"'));
    assert.doesNotMatch(page,/emblazon-arts-studio|domain connection pending/i);
    assert.match(page,/The2TiteXperience/);
    assert.ok(page.includes('href="https://www.icbeautyinyou.com/"'));
  }
  const page=await read("case-studies/emblazon-arts/index.html");
  assert.ok(page.includes('href="https://www.emblazonarts.com/"'));
  assert.match(page,/24 redirects/);
});

test("creative project links connect to examples and preserve booking paths", async () => {
  const page = await read('studio-services/index.html');
  for(const link of ['/booking-suite/', '/services/salon-website-design/', '/services/#service-motion-title','?service=video','?service=workflows','?service=apps','?service=creative&amp;inquiry=agency']) assert.ok(page.includes(link),link);
  for(const route of ['', 'services/', 'organizations/', 'work/']) assert.ok((await read(route+'index.html')).includes('/studio-services/'));
  assert.ok((await read('services/index.html')).includes('id="service-motion-title"'));
  assert.doesNotMatch(page,/fred-form-bid-cloud|linkedin.com|magiccoils.net|emblazonartss@/i);
});

test("gallery has unique projects, live destinations and matching current previews", async () => {
  const gallery = await read("work/index.html");
  const cards = [...gallery.matchAll(/<article class="work-index-card".*?<\/article>/gs)].map(match=>match[0]);
  assert.equal(cards.length,13);
  assert.equal(new Set(cards.map(card=>card.match(/href="([^"]+)"/)?.[1])).size,cards.length);
  for(const [url, asset] of [["luxury-tresses.com","luxury-tresses"],["dmvhomedecisions.com","dmv-home-decisions"],["the2titexperience.com","the2titexperience"],["washingtonwizkids.com","washington-wizkids"]]){
    const card=cards.find(card=>card.includes('href="https://'+url+'/"'));
    assert.ok(card?.includes(asset+'-dec26'),url);
    assert.match(card,/Visit website/);
  }
  for(const path of ['', 'organizations/', 'work/']){
    const html=await read(path+"index.html");
    assert.doesNotMatch(html,/divine[ -]textures|og[ -]?barnes|two-tit-experience\.png/i);
    assert.match(html,/the2titexperience-dec26/);
  }
});
