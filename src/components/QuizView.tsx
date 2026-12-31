import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Device, DeviceCategory, MasteryLevel } from '../types/gallery';
import { CATEGORIES, CATEGORY_MAP } from '../constants/taxonomy';
import { StudioImage } from './StudioImage';

type QuizMode = 'visual' | 'codes' | 'scenario';

interface QuizStats {
  answered: number;
  correct: number;
  streak: number;
  bestStreak: number;
}

interface QuizQuestion {
  prompt: string;
  badge: string;
  codeTag?: string;
  device?: Device;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizViewProps {
  devices: Device[];
  onOpenDevice: (device: Device) => void;
  onChangeMastery: (deviceId: string, mastery: MasteryLevel) => void;
}

const STATS_KEY = 'autobase_quiz_stats_v1';

const STATIC_CODE_QUESTIONS: QuizQuestion[] = [
  {
    prompt: 'Trong bản vẽ P&ID theo chuẩn ISA-5.1, ký hiệu PDIT dùng để chỉ thiết bị nào?',
    badge: 'ISA-5.1 P&ID',
    codeTag: 'PDIT',
    options: [
      'Bộ truyền & hiển thị chênh lệch áp suất (Differential Pressure Indicating Transmitter)',
      'Công tắc báo áp suất cao (Pressure Switch High)',
      'Van điều khiển lưu lượng (Flow Control Valve)',
      'Bộ ghi nhiệt độ lò hơi (Temperature Recorder)',
    ],
    correctIndex: 0,
    explanation: 'P = Pressure (Áp suất), D = Differential (Chênh lệch), I = Indicating (Hiển thị), T = Transmitter (Bộ truyền tín hiệu 4–20mA/HART).',
  },
  {
    prompt: 'Ký hiệu FCV trên sơ đồ công nghệ P&ID có nghĩa là gì?',
    badge: 'ISA-5.1 P&ID',
    codeTag: 'FCV',
    options: [
      'Cảm biến đo lưu lượng điện từ',
      'Van điều khiển lưu lượng (Flow Control Valve)',
      'Công tắc báo dòng chảy thấp',
      'Van xả an toàn áp suất',
    ],
    correctIndex: 1,
    explanation: 'F = Flow (Lưu lượng), C = Control (Điều khiển), V = Valve (Van) — thường là van tuyến tính đi kèm Positioner 4–20mA.',
  },
  {
    prompt: 'Tag LSHH trên bồn chứa hóa chất biểu thị chức năng gì?',
    badge: 'ISA-5.1 P&ID',
    codeTag: 'LSHH',
    options: [
      'Cảm biến đo mức liên tục Radar 80GHz',
      'Công tắc báo mức CAO–CAO khẩn cấp (Level Switch High-High)',
      'Van điều tiết mực nước đáy bồn',
      'Cảm biến báo nhiệt độ cao',
    ],
    correctIndex: 1,
    explanation: 'L = Level, S = Switch, HH = High-High — thường nối vào hệ thống liên động dừng bơm/khóa van chống tràn bồn.',
  },
  {
    prompt: 'Theo tiêu chuẩn IEC 81346, ký hiệu -KM trên bản vẽ tủ điện chỉ thiết bị nào?',
    badge: 'IEC 81346',
    codeTag: '-KM',
    options: [
      'Rơ-le trung gian cách ly tín hiệu',
      'Contactor (Khởi động từ đóng cắt động lực)',
      'Cầu chì bảo vệ bán dẫn',
      'Biến tần điều tốc động cơ',
    ],
    correctIndex: 1,
    explanation: '-KM dùng cho Contactor mạch động lực, phân biệt với -KA (rơ-le trung gian), -KT (timer) và -KF (rơ-le an toàn).',
  },
  {
    prompt: 'Ký hiệu -QS trong bản vẽ điện công nghiệp tương ứng thiết bị nào?',
    badge: 'IEC 81346',
    codeTag: '-QS',
    options: [
      'Cầu dao cách ly phụ tải (Load Break Disconnect Switch)',
      'Bộ nguồn DIN-rail 24VDC',
      'Nút nhấn dừng khẩn cấp E-Stop',
      'Bộ lọc sóng hài EMC',
    ],
    correctIndex: 0,
    explanation: '-QS là cầu dao cách ly / công tắc cô lập nguồn có khóa LOTO trên cửa tủ; -Q là MCB/MCCB/ACB.',
  },
  {
    prompt: 'Ký hiệu -YV (hoặc -Y) trên sơ đồ điện–khí nén chỉ thiết bị nào?',
    badge: 'IEC 81346',
    codeTag: '-YV',
    options: [
      'Đồng hồ áp suất cơ Bourdon',
      'Van điện từ (Solenoid Valve) hoặc phanh từ',
      'Cảm biến từ gắn thân xi-lanh',
      'Bộ nguồn AC-UPS',
    ],
    correctIndex: 1,
    explanation: '-Y / -YV dùng cho cơ cấu chấp hành điện-cơ như cuộn coil van điện từ 5/2, 5/3 hoặc phanh điện từ.',
  },
  {
    prompt: 'Mã PSV trong đường ống hơi / khí nén là viết tắt của thiết bị nào?',
    badge: 'ISA-5.1 P&ID',
    codeTag: 'PSV',
    options: [
      'Van xả an toàn quá áp (Pressure Safety Valve)',
      'Bộ chuyển đổi tín hiệu áp suất 0–10V',
      'Công tắc chênh áp lọc khí',
      'Máy đo áp suất cầm tay',
    ],
    correctIndex: 0,
    explanation: 'P = Pressure, S = Safety (bổ nghĩa an toàn), V = Valve — tự mở cơ khí khi áp vượt ngưỡng cài đặt.',
  },
  {
    prompt: 'Ký hiệu -SF hoặc -KF trên bản vẽ tủ máy hiện đại thường chỉ thiết bị gì?',
    badge: 'IEC 81346',
    codeTag: '-SF / -KF',
    options: [
      'Cảm biến tiệm cận điện dung',
      'Thiết bị an toàn máy (Safety Relay / Safety PLC)',
      'Cầu đấu DIN-rail PE',
      'Quạt lọc gió tủ điện',
    ],
    correctIndex: 1,
    explanation: 'Ký hiệu có chữ F đi kèm (-SF / -KF / -SB) nhấn mạnh chức năng An toàn (Functional Safety — PL d/e, SIL 2/3).',
  },
  {
    prompt: 'Ký hiệu -U1 trên bản vẽ tủ động lực thường đại diện cho thiết bị nào?',
    badge: 'IEC 81346',
    codeTag: '-U1',
    options: [
      'Biến tần (VFD) / Khởi động mềm / Servo Drive',
      'Cầu chì gG',
      'Đèn tháp Andon',
      'Công tắc xoay 3 vị trí',
    ],
    correctIndex: 0,
    explanation: '-U dùng cho bộ biến đổi công suất & truyền động điện tử như VFD, Soft Starter, Servo Drive.',
  },
  {
    prompt: 'Ký hiệu AIT trong nhà máy xử lý nước thải biểu thị thiết bị nào?',
    badge: 'ISA-5.1 P&ID',
    codeTag: 'AIT',
    options: [
      'Cảm biến phân tích hóa lý (pH / DO / EC) kèm hiển thị & ngõ ra 4–20mA',
      'Đồng hồ đo dòng điện xoay chiều',
      'Bộ truyền nhiệt độ RTD PT100',
      'Cảm biến tiệm cận đọc mã vạch',
    ],
    correctIndex: 0,
    explanation: 'A = Analysis (Phân tích: pH, độ dẫn, oxy hòa tan, khí độc), I = Indicating, T = Transmitter.',
  },
];

const SCENARIO_QUESTIONS: QuizQuestion[] = [
  {
    prompt: 'Cảm biến áp suất 4–20mA nối về AI PLC Siemens S7-1200 đột ngột báo raw value âm và dòng đo thực tế là 1.2 mA. Nguyên nhân khả năng cao nhất?',
    badge: 'Xử lý sự cố · NAMUR NE 43',
    options: [
      'Đứt dây vòng dòng 4–20mA hoặc mất nguồn cấp 24VDC cho transmitter',
      'Áp suất trong đường ống đang vượt 150% dải đo',
      'Nhiễu sóng hài biến tần làm tăng dòng đo',
      'Chân cảm biến cài sai địa chỉ Modbus',
    ],
    correctIndex: 0,
    explanation: 'Theo chuẩn NAMUR NE 43, bất kỳ giá trị nào dưới 3.6 mA (vd 0–2 mA) đều báo lỗi đứt dây / mất nguồn cảm biến.',
  },
  {
    prompt: 'Khi bảo vệ bộ điều khiển công suất SCR (Thyristor) cho lò nhiệt điện trở, thiết bị bảo vệ ngắn mạch bắt buộc phải dùng là gì?',
    badge: 'Chọn thiết bị',
    options: [
      'MCB đường cong C thông thường',
      'Cầu chì cắt nhanh bán dẫn (aR / Semiconductor Fuse)',
      'RCCB chống dòng rò 30mA',
      'Rơ-le bảo vệ pha',
    ],
    correctIndex: 1,
    explanation: 'MCB/MCCB cắt quá chậm so với khả năng chịu I²t rất thấp của Thyristor/SCR — bắt buộc dùng cầu chì bán dẫn aR.',
  },
  {
    prompt: 'Động cơ bơm 3 pha 5.5kW có nhãn 230/400V, đấu vào lưới 3 pha 380VAC tại Việt Nam. Bạn phải đấu cuộn dây theo kiểu nào?',
    badge: 'Đấu nối thực tế',
    options: [
      'Đấu Tam giác (Δ) để có mô-men lớn hơn',
      'Đấu Sao (Y) để mỗi cuộn dây chịu đúng 220V',
      'Không cần quan tâm, đấu kiểu nào cũng giống nhau',
      'Đấu nối tiếp với biến trở mặt tủ',
    ],
    correctIndex: 1,
    explanation: 'Mỗi cuộn dây chịu tối đa 230V (số nhỏ trên nhãn), nên với lưới dây 380–400V phải đấu Sao (Y) để áp pha ≈ 220–230V. Đấu nhầm Tam giác sẽ cháy cuộn dây.',
  },
  {
    prompt: 'Tủ phân phối tổng dòng 400A cần bảo vệ chống dòng rò & cháy do chạm đất. Thiết bị nào phù hợp?',
    badge: 'Chọn thiết bị',
    options: [
      'RCCB dân dụng 4P 63A',
      'Rơ-le bảo vệ dòng rò ELR + biến dòng xuyến ZCT phối hợp cuộn cắt MX trên MCCB',
      'Rơ-le nhiệt OLR gắn dưới contactor',
      'Chống sét lan truyền SPD Type 2',
    ],
    correctIndex: 1,
    explanation: 'RCCB chỉ đáp ứng dòng nhỏ (≤100A). Với tủ tổng 400A phải dùng ELR + ZCT luồn cả 3 pha và trung tính N (không luồn PE).',
  },
  {
    prompt: 'Tín hiệu analog 4–20mA của cảm biến mức bồn nhảy loạn mỗi khi biến tần gần đó tăng tốc. Biện pháp gốc rễ đúng kỹ thuật là gì?',
    badge: 'Chống nhiễu EMC',
    options: [
      'Đổi từ dây bọc giáp sang dây đơn PVC thường cho thoáng',
      'Dùng cáp VFD bọc giáp EMC, tách riêng máng cáp động lực khỏi tín hiệu và nối đất giáp 360°',
      'Nối tắt 0VDC nguồn xuống dây pha L1',
      'Tăng thời gian lọc trong HMI lên 60 giây',
    ],
    correctIndex: 1,
    explanation: 'Xung PWM từ VFD gây nhiễu cảm ứng cực mạnh nếu dùng cáp không giáp hoặc đi chung máng cáp với tín hiệu 4–20mA.',
  },
  {
    prompt: 'Cần đo lưu lượng chất lỏng KHÔNG dẫn điện (như dầu nhớt, dung môi) và đo trực tiếp khối lượng (kg/h) độ chính xác cực cao. Chọn loại nào?',
    badge: 'Đo lường P&ID',
    options: [
      'Đồng hồ lưu lượng điện từ (Electromagnetic)',
      'Đồng hồ lưu lượng khối lượng Coriolis',
      'Công tắc báo mức phao quả lê',
      'Cảm biến tiệm cận điện dung',
    ],
    correctIndex: 1,
    explanation: 'Lưu lượng điện từ chỉ đo được chất lỏng dẫn điện (≥ 5 µS/cm). Coriolis đo trực tiếp khối lượng mọi lưu chất kể cả dầu, khí nén, hóa chất.',
  },
  {
    prompt: 'Động cơ máy cắt/băng tải có tải quán tính lớn thường xuyên báo lỗi Overvoltage (Quá áp DC Bus) trên biến tần khi dừng nhanh. Bạn cần lắp thêm gì?',
    badge: 'Xử lý sự cố VFD',
    options: [
      'Điện trở xả (Braking Resistor) nối vào cực P+/PB của biến tần',
      'Rơ-le bảo vệ pha ở đầu vào tủ',
      'Bộ nguồn DC-UPS 24VDC',
      'Switch PoE công nghiệp',
    ],
    correctIndex: 0,
    explanation: 'Khi giảm tốc nhanh, motor biến thành máy phát đẩy năng lượng ngược về tụ DC Bus. Điện trở xả tiêu tán phần năng lượng dư này.',
  },
  {
    prompt: 'Tủ điều khiển PLC đặt trong phòng máy nóng 42°C nhưng mục tiêu nhiệt độ bên trong tủ là 35°C. Giải pháp làm mát đúng là gì?',
    badge: 'Thiết kế tủ điện',
    options: [
      'Khoét 2 quạt lọc gió càng to càng tốt',
      'Bắt buộc dùng Điều hòa tủ điện (Enclosure Air Conditioner)',
      'Dán thêm xốp cách nhiệt quanh tủ',
      'Gỡ gioăng cao su cửa tủ để thoáng khí',
    ],
    correctIndex: 1,
    explanation: 'Quạt lọc gió chỉ có tác dụng khi nhiệt độ ngoài THẤP hơn bên trong (ΔT ≥ 5°C). Khi ngoài nóng hơn trong, quạt chỉ hút hơi nóng vào tủ.',
  },
  {
    prompt: 'Trong dây chuyền đóng gói màng chạy 150 m/phút, cần bắt vạch đen (eye-mark) siêu nhanh để đồng bộ dao cắt. Dùng cảm biến nào?',
    badge: 'Chọn thiết bị',
    options: [
      'Cảm biến siêu âm đo mức',
      'Cảm biến vạch màu / tương phản (Contrast Sensor RGB, 10–50 µs)',
      'Công tắc hành trình cơ khí',
      'Cảm biến nhiệt độ PT100',
    ],
    correctIndex: 1,
    explanation: 'Cảm biến tương phản (Color/Contrast Mark) phát sáng RGB và đáp ứng cực nhanh µs, tránh trượt vạch cắt ở tốc độ cao.',
  },
  {
    prompt: 'Cầu đấu 3 dây cảm biến tiệm cận PNP (Nâu/Xanh dương/Đen) cho kết quả ra thế nào khi phát hiện kim loại?',
    badge: 'Đấu nối thực tế',
    options: [
      'Dây Đen kéo xuống 0VDC (Sinking)',
      'Dây Đen xuất ra +24VDC (Sourcing)',
      'Dây Xanh dương xuất ra 220VAC',
      'Cắt nguồn của cả PLC',
    ],
    correctIndex: 1,
    explanation: 'PNP là Sourcing (xuất dương +24VDC trên dây tín hiệu Đen khi tác động) — phổ biến nhất theo chuẩn châu Âu / Siemens.',
  },
  {
    prompt: 'Với bồn chứa nước máy làm bằng NHỰA (composite) dùng rơ-le điện cực 61F, điều kiện bắt buộc khi lắp que dò là gì?',
    badge: 'Đấu nối thực tế',
    options: [
      'Chỉ cần lắp 1 que duy nhất E1',
      'Bắt buộc thả đủ 3 que E1 (cao), E2 (thấp), E3 (chung đặt sâu nhất)',
      'Nối dây E3 vào dây trung tính N 220VAC',
      'Dùng nguồn DC 12V cho que dò',
    ],
    correctIndex: 1,
    explanation: 'Thành bồn nhựa không dẫn điện nên không thể thay thế que chung E3; phải lắp đủ 3 que inox trong bồn.',
  },
  {
    prompt: 'Vì sao dây cáp chạy liên tục trong xích dẫn cáp (Drag Chain) máy CNC/Robot dễ bị đứt ngầm chỉ sau 3 tháng?',
    badge: 'Cơ khí & Cáp CN',
    options: [
      'Do dùng nhầm cáp PVC cứng cố định thay vì cáp chuyên xích kéo (Class 6 / chainflex)',
      'Do điện áp 24VDC quá cao',
      'Do lắp ốc siết cáp IP68',
      'Do chưa gắn nhãn màu đầu dây',
    ],
    correctIndex: 0,
    explanation: 'Cáp uốn gập liên tục đòi hỏi lõi đồng mềm mịn Class 6, bước xoắn giảm ứng suất và vỏ PUR/TPE chịu mài mòn.',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildVisualQuestion(devices: Device[], catFilter: DeviceCategory | 'all', prevId?: string): QuizQuestion | null {
  const pool = catFilter === 'all' ? devices : devices.filter((d) => d.category === catFilter);
  if (pool.length < 2) return null;
  const candidates = pool.filter((d) => d.id !== prevId);
  const target = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];

  const sameCat = devices.filter((d) => d.id !== target.id && d.category === target.category);
  const others = devices.filter((d) => d.id !== target.id && d.category !== target.category);
  const distractors = shuffle([...shuffle(sameCat).slice(0, 3), ...shuffle(others).slice(0, 3)]).slice(0, 3);
  const optionsRaw = shuffle([target, ...distractors]);
  const correctIndex = optionsRaw.findIndex((o) => o.id === target.id);

  return {
    prompt: 'Quan sát hình ảnh — đây là thiết bị gì?',
    badge: CATEGORY_MAP[target.category]?.shortLabel || 'Nhận diện thiết bị',
    device: target,
    options: optionsRaw.map((o) => o.name),
    correctIndex,
    explanation: `${target.name} (${target.code}) — ${target.summary}`,
  };
}

export function QuizView({ devices, onOpenDevice, onChangeMastery }: QuizViewProps) {
  const [mode, setMode] = useState<QuizMode>('visual');
  const [catFilter, setCatFilter] = useState<DeviceCategory | 'all'>('all');
  const [codeIdx, setCodeIdx] = useState(0);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [visualQ, setVisualQ] = useState<QuizQuestion | null>(() => buildVisualQuestion(devices, 'all'));

  const [stats, setStats] = useState<QuizStats>(() => {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      if (raw) return JSON.parse(raw) as QuizStats;
    } catch {
      // ignore
    }
    return { answered: 0, correct: 0, streak: 0, bestStreak: 0 };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  const codeQuestions = useMemo(() => shuffle(STATIC_CODE_QUESTIONS), []);
  const scenarioQuestions = useMemo(() => shuffle(SCENARIO_QUESTIONS), []);

  const currentQ =
    mode === 'visual'
      ? visualQ
      : mode === 'codes'
        ? codeQuestions[codeIdx % codeQuestions.length]
        : scenarioQuestions[scenarioIdx % scenarioQuestions.length];

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null || !currentQ) return;
    setSelectedOpt(idx);
    const isCorrect = idx === currentQ.correctIndex;
    setStats((prev) => {
      const streak = isCorrect ? prev.streak + 1 : 0;
      return {
        answered: prev.answered + 1,
        correct: prev.correct + (isCorrect ? 1 : 0),
        streak,
        bestStreak: Math.max(prev.bestStreak, streak),
      };
    });
  };

  const handleNext = () => {
    setSelectedOpt(null);
    if (mode === 'visual') {
      setVisualQ(buildVisualQuestion(devices, catFilter, visualQ?.device?.id));
    } else if (mode === 'codes') {
      setCodeIdx((i) => i + 1);
    } else {
      setScenarioIdx((i) => i + 1);
    }
  };

  const handleSwitchMode = (nextMode: QuizMode) => {
    setMode(nextMode);
    setSelectedOpt(null);
    if (nextMode === 'visual') {
      setVisualQ(buildVisualQuestion(devices, catFilter));
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (selectedOpt === null && currentQ && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentQ.options.length) {
          e.preventDefault();
          handleSelectOption(idx);
        }
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedOpt, currentQ, mode, catFilter, visualQ?.device?.id]);

  const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Luyện tập Kỹ sư</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            Nhận diện hình ảnh từ {devices.length} thiết bị · Đọc mã IEC &amp; P&amp;ID · Tình huống xưởng thực tế
          </p>
        </div>

        <div className="inline-flex p-1 rounded-lg border w-fit" style={{ backgroundColor: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}>
          {[
            { id: 'visual' as QuizMode, label: 'Nhìn ảnh đoán' },
            { id: 'codes' as QuizMode, label: 'IEC & P&ID' },
            { id: 'scenario' as QuizMode, label: 'Tình huống' },
          ].map((t) => {
            const active = mode === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSwitchMode(t.id)}
                className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  boxShadow: active ? 'var(--shadow-card)' : 'none',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { k: 'Đã trả lời', v: stats.answered },
          { k: 'Độ chính xác', v: `${accuracy}%` },
          { k: 'Chuỗi đúng hiện tại', v: stats.streak },
          { k: 'Kỷ lục chuỗi đúng', v: stats.bestStreak },
        ].map((s) => (
          <div
            key={s.k}
            className="rounded-xl border px-3.5 py-2.5 flex items-center justify-between"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.k}</span>
            <span className="font-mono-tech text-base font-semibold">{s.v}</span>
          </div>
        ))}
      </div>

      {/* Optional Category Filter for Visual Mode */}
      {mode === 'visual' && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCatFilter('all');
                setSelectedOpt(null);
                setVisualQ(buildVisualQuestion(devices, 'all'));
              }}
              className="px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: catFilter === 'all' ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                borderColor: catFilter === 'all' ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                color: catFilter === 'all' ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
              }}
            >
              Tất cả ({devices.length})
            </button>
            {CATEGORIES.map((c) => {
              const active = catFilter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCatFilter(c.id);
                    setSelectedOpt(null);
                    setVisualQ(buildVisualQuestion(devices, c.id));
                  }}
                  className="px-2.5 py-1 rounded-full border text-xs font-medium cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-subtle)',
                    color: active ? 'var(--btn-primary-text)' : 'var(--text-secondary)',
                  }}
                >
                  {c.shortLabel}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setStats({ answered: 0, correct: 0, streak: 0, bestStreak: 0 })}
            className="text-xs inline-flex items-center gap-1 cursor-pointer hover:underline"
            style={{ color: 'var(--text-muted)' }}
          >
            <RotateCcw className="w-3 h-3" /> Đặt lại điểm
          </button>
        </div>
      )}

      {/* Question Card */}
      {currentQ && (() => {
        const hasMedia = Boolean(currentQ.device || currentQ.codeTag);
        return (
        <article
          className="rounded-2xl border p-5 sm:p-6 space-y-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              {currentQ.badge}
            </span>
            <div className="flex items-center gap-3">
              {stats.streak >= 3 && (
                <span className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--accent-emerald)' }}>
                  <Award className="w-3.5 h-3.5" /> Chuỗi {stats.streak} câu đúng
                </span>
              )}
              <span className="hidden lg:inline text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Phím <kbd className="font-mono-tech px-1 py-0.5 rounded border" style={{ borderColor: 'var(--border-subtle)' }}>1–4</kbd> chọn · <kbd className="font-mono-tech px-1 py-0.5 rounded border" style={{ borderColor: 'var(--border-subtle)' }}>Enter</kbd> tiếp
              </span>
            </div>
          </div>

          <div className={hasMedia ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start' : 'space-y-4'}>
            {hasMedia && (
              <div className="lg:col-span-5">
                {currentQ.codeTag && (
                  <div
                    className="rounded-xl py-10 lg:py-16 px-4 text-center font-mono-tech text-3xl sm:text-4xl font-semibold tracking-wider border flex items-center justify-center"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                  >
                    {currentQ.codeTag}
                  </div>
                )}

                {currentQ.device && (
                  <div
                    className="h-48 lg:h-60 rounded-xl p-4 flex items-center justify-center overflow-hidden border"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                  >
                    <StudioImage
                      src={currentQ.device.productImage}
                      alt="Thiết bị cần nhận diện"
                      fallbackPreset={currentQ.device.visualPreset}
                      className="w-full h-full"
                    />
                  </div>
                )}
              </div>
            )}

            <div className={hasMedia ? 'lg:col-span-7 space-y-3.5' : 'space-y-3.5'}>
              <h3 className="text-base sm:text-lg font-semibold leading-snug">{currentQ.prompt}</h3>

              <div className="grid grid-cols-1 gap-2">
                {currentQ.options.map((opt, idx) => {
                  const revealed = selectedOpt !== null;
                  const isCorrect = idx === currentQ.correctIndex;
                  const isChosen = idx === selectedOpt;
                  let borderColor = 'var(--border-subtle)';
                  let bg = 'var(--bg-surface)';
                  let fg = 'var(--text-primary)';
                  if (revealed) {
                    if (isCorrect) {
                      borderColor = 'rgba(4,120,87,0.45)';
                      bg = 'var(--accent-emerald-soft)';
                      fg = 'var(--accent-emerald)';
                    } else if (isChosen) {
                      borderColor = 'rgba(190,18,60,0.4)';
                      bg = 'var(--accent-rose-soft)';
                      fg = 'var(--accent-rose)';
                    }
                  }
                  return (
                    <button
                      key={`${opt}-${idx}`}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleSelectOption(idx)}
                      className="text-left px-3.5 py-2.5 rounded-xl border text-sm font-medium flex items-center justify-between gap-3 cursor-pointer transition-colors disabled:cursor-default hover:bg-[var(--bg-hover)]"
                      style={{ backgroundColor: bg, borderColor, color: fg }}
                    >
                      <span>
                        <span className="font-mono-tech mr-2 opacity-60">{idx + 1}. {String.fromCharCode(65 + idx)} —</span>
                        {opt}
                      </span>
                      {revealed && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {revealed && isChosen && !isCorrect && <XCircle className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div
                  className="rounded-xl p-3.5 border space-y-2.5"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
                >
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Giải thích: </strong>
                    {currentQ.explanation}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {currentQ.device && (
                        <>
                          <button
                            type="button"
                            onClick={() => onOpenDevice(currentQ.device!)}
                            className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                          >
                            Xem hồ sơ <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          {currentQ.device.mastery !== 'mastered' && (
                            <button
                              type="button"
                              onClick={() => onChangeMastery(currentQ.device!.id, 'mastered')}
                              className="px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                              style={{ backgroundColor: 'var(--accent-emerald-soft)', borderColor: 'rgba(4,120,87,0.28)', color: 'var(--accent-emerald)' }}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Nắm vững
                            </button>
                          )}
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{ backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }}
                    >
                      Câu tiếp theo <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
        );
      })()}
    </div>
  );
}
