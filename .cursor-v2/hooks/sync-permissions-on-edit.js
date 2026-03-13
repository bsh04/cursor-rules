const { execSync } = require('child_process');

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
    try {
        const { file_path } = JSON.parse(input);

        if (file_path && file_path.replace(/\\/g, '/').endsWith('src/lib/constants/permission.constants.ts')) {
            execSync('npm run prisma-seed', { stdio: 'ignore', timeout: 30000 });
            execSync('npm run generate-permissions', { stdio: 'ignore', timeout: 15000 });
        }
    } catch {
        // fail-open
    }
    process.exit(0);
});
