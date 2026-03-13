const DANGEROUS_PATTERNS = [
    /\bgit\s+push\s+.*--force\b/,
    /\bgit\s+reset\s+--hard\b/,
    /\bdrop\s+(database|table)\b/i,
    /\bformat\s+[a-z]:/i,
    /\bdel\s+\/[sq]/i,
    /\bprisma\s+migrate\s+reset\b/,
    /\bprisma\s+db\s+push\s+.*--force-reset\b/,
];

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
    try {
        const { command } = JSON.parse(input);

        const match = DANGEROUS_PATTERNS.find((p) => p.test(command));
        if (match) {
            process.stdout.write(
                JSON.stringify({
                    permission: 'deny',
                    user_message: `Blocked dangerous command: ${command}`,
                    agent_message: `Command "${command}" was blocked by a safety hook. Use a safer alternative.`,
                }),
            );
            process.exit(0);
        }
    } catch {
        // fail-open
    }

    process.stdout.write(JSON.stringify({ permission: 'allow' }));
    process.exit(0);
});
