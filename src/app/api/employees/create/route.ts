import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function POST(req: Request) {
    const body = await req.json();
    const { employee_id, name } = body;

    if (!employee_id || !name) {
        return NextResponse.json(
            { error: 'employee_id и name обязательны' },
            { status: 400 }
        );
    }

    try {
        const employee = await prisma.employee.create({
            data: {
                employee_id,
                name,
            },
        });

        return NextResponse.json(employee);
    } catch (error) {
        return NextResponse.json(
            { error: 'Ошибка при создании', details: String(error) },
            { status: 500 }
        );
    }
}
