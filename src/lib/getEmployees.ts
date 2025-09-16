export const fetchEmployees = async () => {
    const webhook = process.env.BITRIX_WEBHOOK;

    if (!webhook) {
        throw new Error('❌ Не указан BITRIX_WEBHOOK в .env');
    }

    const response = await fetch(`${webhook}/user.get`);

    if (!response.ok) {
        throw new Error(`❌ Ошибка при запросе: ${response.statusText}`);
    }

    const data = await response.json();

    return data.result;
};
