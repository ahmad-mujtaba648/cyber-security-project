const fs = require('fs');
const cheerio = require('cheerio');
const HTMLtoJSX = require('htmltojsx');

const converter = new HTMLtoJSX({
    createClass: false
});

const pages = {
    About: ['AboutHero', 'Mission', 'Stats', 'Team'],
    Services: ['ServicesHero', 'ServicesGrid', 'SecurityApproach', 'Industries', 'CallToAction'],
    Contact: ['ContactHero', 'ContactInfo', 'ContactForm', 'Faq'],
    Login: ['LoginForm'],
    Signup: ['SignupForm']
};

for (const [page, names] of Object.entries(pages)) {

    const lower = page.toLowerCase();
    const source = `src/pages/${lower}.html`;

    if (!fs.existsSync(source)) {
        console.log(`Missing file: ${source}`);
        continue;
    }

    const $ = cheerio.load(fs.readFileSync(source, 'utf8'));

    $('script, style, header, footer, #mobile-menu').remove();

    let main = $('main').first();

    if (!main.length) {
        main = $('body');
    }

    main.find('*').each((i, element) => {
        for (const attr of Object.keys(element.attribs || {})) {
            if (attr.startsWith('on')) {
                $(element).removeAttr(attr);
            }
        }
    });

    main.find('img').each((i, element) => {
        const src = $(element).attr('src') || '';

        if (src.includes('assets/')) {
            $(element).attr(
                'src',
                '/src/assets/' + src.split('assets/').pop()
            );
        }
    });

    main.find('a').each((i, element) => {
        const href = $(element).attr('href') || '';
        const match = href.match(
            /(?:^|\/)(index|about|services|contact|login|signup)\.html(#[\w-]+)?$/i
        );

        if (match) {
            const route = match[1].toLowerCase();
            $(element).attr(
                'href',
                (route === 'index' ? '/' : '/' + route) +
                (match[2] || '')
            );
        }
    });

    const folder = `src/components/views/${lower}`;

    fs.mkdirSync(folder, { recursive: true });

    let sections = main.children().toArray();

    if (names.length === 1 || sections.length === 0) {
        sections = [main[0]];
    }

    const components = [];

    sections.forEach((section, index) => {

        const name = names[index] || `${page}Section${index + 1}`;

        let html = $.html(section);

        if (section === main[0]) {
            html = `<div>${main.html()}</div>`;
        }

        let jsx = converter.convert(html);

        jsx = jsx.replace(
            /<a\b([^>]*?)href="(\/[^"]*)"([^>]*?)>([\s\S]*?)<\/a>/g,
            '<Link$1to="$2"$3>$4</Link>'
        );

        const imports = jsx.includes('<Link')
            ? "import { Link } from 'react-router-dom';\n"
            : '';

        if (page === 'Login' || page === 'Signup') {
            jsx = jsx.replace(
                /<form\b[^>]*>/g,
                match => {
                    const clean = match
                        .replace(/\saction="[^"]*"/g, '')
                        .replace(/\smethod="[^"]*"/g, '');

                    return clean.replace(
                        />$/,
                        " onSubmit={e => { e.preventDefault(); alert('Demo form only. Authentication is not connected.'); }}>"
                    );
                }
            );
        }

        fs.writeFileSync(
            `${folder}/${name}.jsx`,
            `${imports}
export default function ${name}() {
    return (
        <>
            ${jsx}
        </>
    );
}
`
        );

        components.push(name);
    });

    const imports = components.map(name =>
        `import ${name} from '../views/${lower}/${name}';`
    ).join('\n');

    const content = components.map(name =>
        `            <${name} />`
    ).join('\n');

    fs.writeFileSync(
        `src/components/pages/${page}.jsx`,
        `import { useEffect } from 'react';
${imports}

export default function ${page}() {
    useEffect(() => {
        document.title = '${page} - CyberSec';
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
${content}
        </>
    );
}
`
    );

    console.log(`Converted: ${page} (${components.length} components)`);
}