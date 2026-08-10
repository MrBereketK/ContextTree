export function formatAsMarkdown(tree: string): string {
  return `
# Repository Structure
The following is the directory structure of the repository.

\`\`\`text
${tree}\`\`\`
`;
}
