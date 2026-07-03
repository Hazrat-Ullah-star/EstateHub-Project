const fs = require('fs');
const path = require('path');

const clientSrcDir = path.join(__dirname, 'client', 'src');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(dirPath);
    }
  });
}

walkDir(clientSrcDir, (filePath) => {
  if (!filePath.endsWith('.ts') && !filePath.endsWith('.tsx')) {
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Count matches of '\bReact\b' in the file
  const reactMatches = content.match(/\bReact\b/g);
  const reactCount = reactMatches ? reactMatches.length : 0;

  if (reactCount > 0) {
    // Let's check if React is actually used anywhere other than imports
    // An import looks like:
    // import React ... from 'react'
    // Let's count how many times React is used in import statements
    const importRegexes = [
      /import\s+React\s+from\s+['"]react['"]/g,
      /import\s+React\s*,\s*\{[^}]*\}\s+from\s+['"]react['"]/g,
      /import\s+\{[^}]*\}\s*,\s*React\s+from\s+['"]react['"]/g,
      /import\s+\*\s+as\s+React\s+from\s+['"]react['"]/g
    ];

    let importUses = 0;
    for (const regex of importRegexes) {
      const matches = content.match(regex);
      if (matches) {
        importUses += matches.length;
      }
    }

    // If all occurrences of React in the file are just in the imports, then it's unused!
    // Or if the file doesn't use the word React outside the import statement.
    // Let's inspect if React is used in type definitions or JSX like React.useState, React.FC, React.ReactNode, etc.
    // If not, we can remove the React import.
    
    // Specifically, let's remove 'React' from imports if it is unused
    // Case 1: import React from 'react';
    if (reactCount === 1 && /import\s+React\s+from\s+['"]react['"];?/g.test(content)) {
      content = content.replace(/import\s+React\s+from\s+['"]react['"];?\r?\n?/g, '');
    }
    // Case 2: import React, { ... } from 'react';
    else if (content.includes("import React,")) {
      // Check if React is used elsewhere (i.e. more than once in the file, since "React," is 1, and "from 'react'" is not matched by \bReact\b if it is lowercase react, but the import name itself has React once).
      // Actually, let's look for "\bReact\b" uses. If there are no other uses of the word React, we can remove it.
      // Let's test if there is any React.FC, React.useState, React.ReactNode, etc.
      // If we find zero occurrences of React. or ReactNode or ReactElement or ReactFC, and we only have import React, { ... } from 'react';
      const isReactUsed = /\bReact\./.test(content) || /\bReactNode\b/.test(content) || /\bReactElement\b/.test(content) || /\bReact\.FC\b/.test(content);
      if (!isReactUsed) {
        content = content.replace(/import\s+React\s*,\s*\{/g, 'import {');
        content = content.replace(/import\s*\{([^}]+)\}\s*,\s*React\s+from/g, 'import {$1} from');
      }
    }
  }

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Cleaned unused React import in: ${path.relative(__dirname, filePath)}`);
  }
});
