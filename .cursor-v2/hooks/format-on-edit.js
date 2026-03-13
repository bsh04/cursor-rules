const { execSync } = require('child_process');
const fs = require('fs');

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
    try {
        const { file_path } = JSON.parse(input);
        if (!file_path || !fs.existsSync(file_path)) {
            process.exit(0);
        }

        const ext = file_path.split('.').pop().toLowerCase();
        const supported = ['ts', 'js', 'json'];
        if (!supported.includes(ext)) {
            process.exit(0);
        }

        execSync(`npx prettier --write "${file_path}"`, {
            stdio: 'ignore',
            timeout: 15000,
        });
    } catch {
        // fail-open
    }
    process.exit(0);
});
