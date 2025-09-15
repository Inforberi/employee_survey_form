type Question = {
    id: string;
    text: string;
};

const SPREADSHEET_ID = process.env.SPREADSHEET_ID;
const SHEET_NAME = process.env.SHEET_NAME;

export const getQuestionsFromSpreadsheet = async (): Promise<Question[]> => {
    const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/export?format=csv&sheet=${SHEET_NAME}`;

    const res = await fetch(url);
    const csv = await res.text();

    const lines = csv.trim().split('\n');

    const questions: Question[] = lines.slice(1).map((line) => {
        const columns = line.split(',');
        const id = columns[0]?.trim() || '';
        const text = columns[1]?.trim() || '';

        return { id, text };
    });

    return questions.filter((q) => q.id && q.text);
};
