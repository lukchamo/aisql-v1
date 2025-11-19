#!/usr/bin/env node
import { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';
import process from 'process';

const program = new Command();

program
  .name('aisql')
  .description('AISQL Contracts CLI')
  .version('1.0.0');

program
  .command('init <projectName>')
  .description('Initialize a new AISQL project with example schemas')
  .action((projectName) => {
    const projectPath = path.join(process.cwd(), projectName);
    const srcPath = path.join(projectPath, 'src');
    const schemaPath = path.join(srcPath, 'schemas');
    
    console.log(`\n🚀 Initializing AISQL project: ${projectName}\n`);
    
    if (fs.existsSync(projectPath)) {
      console.error(`❌ Error: Directory ${projectName} already exists.`);
      process.exit(1);
    }

    // 1. Create Directory Structure
    fs.mkdirSync(projectPath);
    fs.mkdirSync(srcPath);
    fs.mkdirSync(schemaPath);
    console.log("✓ Created directory structure");

    // 2. Create package.json
    const packageJson = {
      name: projectName,
      version: "0.1.0",
      main: "dist/index.js",
      scripts: {
        "start": "ts-node src/index.ts",
        "build": "tsc"
      },
      dependencies: {
        "@aisql/contracts": "^1.0.0",
        "zod": "^3.22.0",
        "dotenv": "^16.0.0"
      },
      devDependencies: {
        "typescript": "^5.0.0",
        "ts-node": "^10.9.0",
        "@types/node": "^20.0.0"
      }
    };
    fs.writeFileSync(
      path.join(projectPath, 'package.json'), 
      JSON.stringify(packageJson, null, 2)
    );
    console.log("✓ Generated package.json");

    // 3. Create tsconfig.json
    const tsConfig = {
      compilerOptions: {
        target: "ES2020",
        module: "commonjs",
        strict: true,
        esModuleInterop: true,
        outDir: "./dist"
      },
      include: ["src/**/*"]
    };
    fs.writeFileSync(
      path.join(projectPath, 'tsconfig.json'), 
      JSON.stringify(tsConfig, null, 2)
    );
    console.log("✓ Generated tsconfig.json");

    // 4. Create .env.example
    fs.writeFileSync(
      path.join(projectPath, '.env.example'), 
      'AISQL_API_KEY=your_gemini_api_key_here\n'
    );

    // 5. Create Example Schema
    const productSchemaContent = `import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.string().uuid(),
  name: z.string().describe('Name of the product'),
  price: z.number().min(0).describe('Price in USD'),
  category: z.enum(['Electronics', 'Clothing', 'Home', 'Books']),
  inStock: z.boolean(),
  rating: z.number().min(0).max(5).optional()
});

export type Product = z.infer<typeof ProductSchema>;
`;
    fs.writeFileSync(
      path.join(schemaPath, 'product.ts'),
      productSchemaContent
    );
    console.log("✓ Generated example schema: src/schemas/product.ts");

    // 6. Create Entry Point
    const indexContent = `import { AISQLClient } from '@aisql/contracts';
import { ProductSchema } from './schemas/product';
import 'dotenv/config';

async function main() {
  // Initialize client
  const client = new AISQLClient({
    apiKey: process.env.AISQL_API_KEY
  });

  console.log("🤖 querying AISQL...");

  try {
    // Query data
    const { data, contextId } = await client.request({
      intention: "Generate 3 high-end electronics products sorted by price",
      contract: ProductSchema.array().length(3)
    });

    console.log("\\n📦 Result:");
    console.log(JSON.stringify(data, null, 2));
    console.log(\`\\n✨ Context ID: \${contextId}\`);
    
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
`;
    fs.writeFileSync(
      path.join(srcPath, 'index.ts'),
      indexContent
    );
    console.log("✓ Generated entry point: src/index.ts");

    console.log(`\n✨ Project ready! To get started:\n`);
    console.log(`  cd ${projectName}`);
    console.log(`  npm install`);
    console.log(`  cp .env.example .env  # And add your API key`);
    console.log(`  npm start\n`);
  });

program.parse(process.argv);