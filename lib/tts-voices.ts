export interface TtsVoice {
  id: string;
  lang: 'ko' | 'en' | 'es' | 'ja' | 'zh';
  langLabel: string;
  name: string;
  gender: 'Female' | 'Male';
  style: string;
  sample: string;
}

export const TTS_VOICES: TtsVoice[] = [
  // Korean
  {
    id: 'ko-KR-SunHiNeural',
    lang: 'ko',
    langLabel: '한국어',
    name: '선희 (SunHi)',
    gender: 'Female',
    style: '밝고 또렷한 표준 서울 · 유튜브/릴스 1순위',
    sample: '안녕하세요! 오늘도 딱 1분만 따라 해보세요. 서울 현지인이 매일 쓰는 핵심 표현입니다.',
  },
  {
    id: 'ko-KR-InJoonNeural',
    lang: 'ko',
    langLabel: '한국어',
    name: '인준 (InJoon)',
    gender: 'Male',
    style: '차분하고 신뢰감 있는 아나운서·다큐 톤',
    sample: '지금부터 2026년 AI 데이터센터 전력 시장의 핵심 변화를 3분 안에 정리해 드리겠습니다.',
  },
  {
    id: 'ko-KR-HyunsuMultilingualNeural',
    lang: 'ko',
    langLabel: '한국어',
    name: '현수 (Hyunsu)',
    gender: 'Male',
    style: '자연스러운 대화체 · 다국어 혼용 최적화',
    sample: '해외 출장이나 여행에서 가장 자주 쓰는 영어 패턴, 오늘 바로 입에 붙여보시죠.',
  },
  // English
  {
    id: 'en-US-JennyNeural',
    lang: 'en',
    langLabel: 'English',
    name: 'Jenny (US)',
    gender: 'Female',
    style: 'Clear American · LanguageLoop / KoreanLoop 표준',
    sample: 'Welcome to Seoul! Show your physical passport at Olive Young to save up to 8 percent instantly.',
  },
  {
    id: 'en-US-AndrewMultilingualNeural',
    lang: 'en',
    langLabel: 'English',
    name: 'Andrew (US)',
    gender: 'Male',
    style: 'Warm Documentary & Business Narrator',
    sample: 'Most travelers leave hundreds of dollars in hotel perks on the table without realizing it.',
  },
  {
    id: 'en-US-AvaMultilingualNeural',
    lang: 'en',
    langLabel: 'English',
    name: 'Ava (US)',
    gender: 'Female',
    style: 'Modern Conversational · Reels & Shorts',
    sample: 'Save this 3-day Seoul itinerary before your flight—zero backtracking, pure local favorites.',
  },
  {
    id: 'en-GB-SoniaNeural',
    lang: 'en',
    langLabel: 'English',
    name: 'Sonia (UK)',
    gender: 'Female',
    style: 'Refined British Luxury & Editorial',
    sample: 'Discover five-star luxury hotels in Seoul with complimentary daily breakfast and VIP upgrades.',
  },
  // Spanish
  {
    id: 'es-MX-DaliaNeural',
    lang: 'es',
    langLabel: 'Español',
    name: 'Dalia (MX)',
    gender: 'Female',
    style: 'Claro Latinoamericano · Hola Coreano 표준',
    sample: '¡Hola! Hoy vamos a dominar las partículas coreanas paso a paso con ejemplos reales de Seúl.',
  },
  {
    id: 'es-ES-ElviraNeural',
    lang: 'es',
    langLabel: 'Español',
    name: 'Elvira (ES)',
    gender: 'Female',
    style: 'Español de España · Estándar',
    sample: 'Descubre cómo usar el Tax Free en Corea del Sur y ahorrar hasta un ocho por ciento al instante.',
  },
  {
    id: 'es-MX-JorgeNeural',
    lang: 'es',
    langLabel: 'Español',
    name: 'Jorge (MX)',
    gender: 'Male',
    style: 'Voz masculina cálida y dinámica',
    sample: 'Guarda esta guía de tres días en Seúl para tu próximo viaje a Corea.',
  },
  // Japanese
  {
    id: 'ja-JP-NanamiNeural',
    lang: 'ja',
    langLabel: '日本語',
    name: 'Nanami (JP)',
    gender: 'Female',
    style: '自然で明瞭な標準日本語',
    sample: 'こんにちは！ソウル旅行で今すぐ使える便利な韓国語フレーズを一緒に練習しましょう。',
  },
  {
    id: 'ja-JP-KeitaNeural',
    lang: 'ja',
    langLabel: '日本語',
    name: 'Keita (JP)',
    gender: 'Male',
    style: '落ち着いたナレーション',
    sample: 'パーソナルカラー診断で、あなたに最も似合うK-Beautyリップカラーを見つけましょう。',
  },
  // Chinese
  {
    id: 'zh-CN-XiaoxiaoNeural',
    lang: 'zh',
    langLabel: '中文',
    name: 'Xiaoxiao (CN)',
    gender: 'Female',
    style: '温暖自然标准普通话',
    sample: '欢迎来到首尔！在明洞和圣水洞购物时，记得带上护照享受即时退税。',
  },
  {
    id: 'zh-CN-YunxiNeural',
    lang: 'zh',
    langLabel: '中文',
    name: 'Yunxi (CN)',
    gender: 'Male',
    style: '清晰沉稳解说音色',
    sample: '今天为您介绍首尔最值得入住的五家五星级奢华酒店。',
  },
];

export const ALLOWED_VOICE_IDS = new Set(TTS_VOICES.map((v) => v.id));
