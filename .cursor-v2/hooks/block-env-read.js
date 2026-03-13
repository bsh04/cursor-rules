let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
    try {
        const { file_path } = JSON.parse(input);
        const name = file_path.replace(/\\/g, '/').split('/').pop();

        if (name.startsWith('.env')) {
            process.stdout.write(
                JSON.stringify({
                    permission: 'deny',
                    user_message: `Blocked: reading ${name} is not allowed (contains secrets).`,
                }),
            );
            process.exit(0);
        }
    } catch {
        process.stdout.write(JSON.stringify({ permission: 'deny', user_message: 'Hook error — read blocked.' }));
        process.exit(0);
    }

    process.stdout.write(JSON.stringify({ permission: 'allow' }));
    process.exit(0);
});
