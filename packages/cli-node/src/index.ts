#!/usr/bin/env node

import { Command } from 'commander';
import { scanDirectory } from './scanner';
import { formatAsMarkdown } from './formatters/markdown';
import { formatAsXml } from './formatters/xml'; // <-- Import the new formatter

const program = new Command();

program
  .name('context-tree')
  .description('🌲 AI-optimized directory scanner for LLM context')
  .version('1.0.0');

program
  .argument('[directory]', 'The directory to scan', '.')
  .option('-f, --format <type>', 'Output format: markdown or xml', 'markdown')
  .action((directory, options) => {
    try {
      const rawTree = scanDirectory(directory);
      let finalOutput = '';

      // Route the output to the correct formatter
      if (options.format === 'markdown') {
        finalOutput = formatAsMarkdown(rawTree);
      } else if (options.format === 'xml') {
        finalOutput = formatAsXml(rawTree);
      } else {
        console.error(`\n❌ Unknown format: ${options.format}. Please use 'markdown' or 'xml'.`);
        process.exit(1);
      }

      console.log(finalOutput);
      
    } catch (error: any) {
      console.error(`\n❌ Error scanning directory: ${error.message}`);
    }
  });

program.parse();