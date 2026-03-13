const { execSync } = require('child_process');

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
    try {
        const { file_path } = JSON.parse(input);

        if (file_path && file_path.replace(/\\/g, '/').endsWith('prisma/schema.prisma')) {
            execSync('npx prisma generate', {
                stdio: 'ignore',
                timeout: 30000,
            });
        }
    } catch {
        // fail-open
    }
    process.exit(0);
});
