#! /usr/bin/env node

import { Command } from 'commander';
import path from 'path';
import degit from 'degit';

const program = new Command();

const templates = {
  'webscraper': 'https://github.com/neatglyphs/summoner-template-webscraper.git',
  'wordpress': 'https://github.com/neatglyphs/summoner-template-wp.git',
};

program
  .name('summon')
  .description('Clone a project template from GitHub')
  .argument('<template>', 'Template to clone')
  .argument('[targetDir]', 'Directory to clone into', '.')
  .action(async (template, targetDir) => {
    if (!templates[template]) {
      console.error(`❌ Unknown template "${template}". Available: ${Object.keys(templates).join(', ')}`);
      process.exit(1);
    }

    const repo = templates[template];
    const dest = path.resolve(targetDir);

    console.log(`✨ Summoning ${template} into ${dest}...`);

    try {
      // Create a degit emitter
      const emitter = degit(repo, { cache: false, force: true, verbose: true });

      // Clone into destination
      await emitter.clone(dest);

      console.log(`✅ Project ${template} summoned at ${dest}`);
    } catch (err) {
      console.error('❌ Failed to clone template:', err);
      process.exit(1);
    }
  });

program.parse();