import designTokens from "./design-token.json";

const hexMap = new Map();

for (let key in designTokens) {
  designTokens[key as keyof typeof designTokens].$value
    && hexMap.set(key, designTokens[key as keyof typeof designTokens].$value.hex)
}

console.log(hexMap)

let colorDecl = "";
hexMap.forEach((v: string, k: string) => colorDecl += `  --color-${k}: ${v};\n`);

let colorThemeFile = `@theme {
${colorDecl}}`;

Bun.write("src/colors.css", colorThemeFile);

console.log("extracted colors as tailwindcss theme");
console.log("wrote 1 file (src/colors.css)");
