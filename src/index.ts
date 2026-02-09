import chalk from "chalk";
const logs = console.log;

type ActionType = "SUCCESS" | "ERROR" | "WARNING" | "INFO";

const actionEmoji: Record<ActionType, string> = {
    SUCCESS: "✅",
    ERROR: "❌",
    WARNING: "⚠️",
    INFO: "ℹ️",
};

const colors = {
    SUCCESS: chalk.hex("#22c55e").bold,
    ERROR: chalk.hex("#ef4444").bold,
    WARNING: chalk.hex("#f59e0b").bold,
    INFO: chalk.hex("#38bdf8").bold,
};

const MAX_WIDTH = 82;

const wrapText = (text: string, prefixLength: number): string[] => {
    const availableWidth = MAX_WIDTH - prefixLength;
    const words = text.split(" ");
    const lines: string[] = [];
    let currentLine = "";

    for (const word of words) {
        if ((currentLine + word).length <= availableWidth) {
            currentLine += word + " ";
        } else {
            lines.push(currentLine.trim());
            currentLine = word + " ";
        }
    }

    if (currentLine) lines.push(currentLine.trim());
    return lines;
};

const handlers = (msg: string, action: ActionType) => {
    const color = colors[action];
    const dash = "-".repeat(MAX_WIDTH);
    const prefix = `${action} - `;

    const emoji = actionEmoji[action];
    const finalMessage = msg.startsWith(emoji) ? msg : `${emoji} ${msg}`;

    const msgLines = wrapText(finalMessage, prefix.length);

    logs("\n" + color(dash));
    msgLines.forEach((line, index) => {
        const prefixText = index === 0 ? color(prefix) : " ".repeat(prefix.length);
        const coloredMessage = chalk.white.dim(line);
        logs((prefixText + coloredMessage).padEnd(MAX_WIDTH, " "));
    });
    logs(color(dash));
};

export const successLogs = (msg = "Operation completed successfully") =>
    handlers(msg, "SUCCESS");

export const errorLogs = (msg = "An unexpected error occurred") =>
    handlers(msg, "ERROR");

export const warningLogs = (msg = "A potential issue was detected") =>
    handlers(msg, "WARNING");

export const infoLogs = (msg = "Here’s some useful information") =>
    handlers(msg, "INFO");

