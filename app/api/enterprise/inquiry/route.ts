import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DEFAULT_CHAT_ID = '8971100274';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const company = String(body?.company || '').trim().slice(0, 100);
    const contactName = String(body?.contactName || '').trim().slice(0, 80);
    const contact = String(body?.contact || '').trim().slice(0, 120);
    const teamSize = String(body?.teamSize || '10~50명').trim().slice(0, 40);
    const plan = String(body?.plan || 'Standard (월 150만 원)').trim().slice(0, 60);
    const note = String(body?.note || '').trim().slice(0, 800);

    if (!company || !contactName || !contact) {
      return NextResponse.json(
        { error: '회사명, 담당자 성함, 연락처(이메일 또는 전화번호)를 모두 입력해 주세요.' },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN || process.env.HERMES_TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID || DEFAULT_CHAT_ID;

    if (botToken) {
      const text = [
        '🏢 <b>[CellHana Private B2B 도입/데모 상담 접수!]</b>',
        '',
        `• <b>회사/법인명</b>: ${company}`,
        `• <b>담당자</b>: ${contactName}`,
        `• <b>연락처</b>: ${contact}`,
        `• <b>조직 규모</b>: ${teamSize}`,
        `• <b>관심 요금제</b>: ${plan}`,
        note ? `• <b>문의 내용</b>: ${note}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
        }),
      }).catch(() => {});
    }

    return NextResponse.json({
      ok: true,
      message: '상담 신청이 정상 접수되었습니다. 영업일 기준 4시간 이내에 연락드리겠습니다.',
    });
  } catch {
    return NextResponse.json({ error: '요청 처리 중 오류가 발생했습니다.' }, { status: 400 });
  }
}
