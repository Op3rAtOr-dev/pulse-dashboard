import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const engagementData = [
  { name: "14 апр", value: 58, prev: 52 },
  { name: "21 апр", value: 65, prev: 54 },
  { name: "28 апр", value: 72, prev: 50 },
  { name: "5 мая", value: 90, prev: 42 },
  { name: "12 мая", value: 74, prev: 38 },
  { name: "19 мая", value: 82, prev: 60 },
];

const stressData = [
  { name: "14 апр", value: 5.2 },
  { name: "21 апр", value: 5.8 },
  { name: "28 апр", value: 7.1 },
  { name: "5 мая", value: 6.3 },
  { name: "12 мая", value: 7.5 },
  { name: "19 мая", value: 7.0 },
];

const participationData = [
  { name: "Участвуют", value: 82 },
  { name: "Не участвуют", value: 18 },
];

const COLORS = ["#2563eb", "#dbeafe"];

function StatCard({
  title,
  value,
  change,
  miniColor,
}) {
  return (
    <div className="bg-white rounded-[24px] p-4 border border-gray-100 shadow-sm">
      
      <div className="flex justify-between items-start mb-3">

        <div>
          <p className="text-gray-500 text-[12px] mb-2 leading-tight">
            {title}
          </p>

          <h3 className="text-[42px] font-bold text-[#111827] leading-none">
            {value}
          </h3>
        </div>

        <div className={`w-16 h-10 rounded-xl opacity-30 ${miniColor}`} />

      </div>

      <div className="flex items-center gap-2">
        <span className="text-green-500 text-sm font-semibold">
          ↑ {change}
        </span>

        <span className="text-gray-400 text-[11px]">
          к прошлой неделе
        </span>
      </div>

    </div>
  );
}

function CommentCard({
  name,
  role,
  text,
  badge,
  badgeColor,
}) {
  return (
    <div className="bg-white rounded-[22px] p-4 border border-gray-100 shadow-sm">

      <div className="flex justify-between items-start mb-4">

        <div className="flex gap-3">

          <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
            {name[0]}
          </div>

          <div>
            <h4 className="font-semibold text-[17px] text-gray-900">
              {name}
            </h4>

            <p className="text-gray-500 text-sm">
              {role}
            </p>
          </div>

        </div>

        <div className="text-[12px] text-gray-400">
          Сегодня
        </div>

      </div>

      <p className="text-gray-700 text-[14px] leading-relaxed mb-4">
        {text}
      </p>

      <span className={`px-3 py-1 rounded-xl text-xs font-medium ${badgeColor}`}>
        {badge}
      </span>

    </div>
  );
}

function App() {
  return (
    <div className="h-screen overflow-hidden bg-[#f3f5f9] flex font-sans">

      {/* Sidebar */}
      <div className="w-[220px] bg-[#0f172a] text-white flex flex-col">

        <div className="px-6 py-6 border-b border-white/10">
          <h1 className="text-[26px] font-bold">
            Дашборд
          </h1>
        </div>

        <div className="p-4 space-y-2">

          <div className="bg-blue-600 rounded-2xl px-4 py-3 text-sm font-medium">
            Обзор
          </div>

          {[
            "Команды",
            "Опросы",
            "Аналитика",
            "Сравнение",
            "Уведомления",
            "Настройки",
          ].map((item) => (
            <div
              key={item}
              className="px-4 py-3 text-sm text-gray-300 hover:bg-white/5 rounded-2xl transition"
            >
              {item}
            </div>
          ))}

        </div>

        <div className="mt-auto p-4 border-t border-white/10">

          <h3 className="text-lg font-semibold mb-4">
            Фильтр
          </h3>

          <div className="space-y-4">

            <div>
              <p className="text-[12px] text-gray-400 mb-2">
                Период
              </p>

              <div className="bg-[#111827] border border-white/10 rounded-xl px-4 py-3 text-sm">
                20 апр — 20 мая
              </div>
            </div>

            <div>
              <p className="text-[12px] text-gray-400 mb-2">
                Подразделение
              </p>

              <div className="bg-[#111827] border border-white/10 rounded-xl px-4 py-3 text-sm">
                Все подразделения
              </div>
            </div>

            <button className="w-full bg-white/10 hover:bg-white/20 transition rounded-xl py-3 text-sm">
              Сбросить
            </button>

          </div>

        </div>

      </div>

      {/* Main */}
      <div className="flex-1 overflow-auto p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <div>
            <h2 className="text-[48px] font-bold text-[#111827] leading-none mb-2">
              Обзор вовлечённости
            </h2>

            <p className="text-gray-500 text-sm">
              Мониторинг состояния гибридных команд
            </p>
          </div>

          <div className="flex items-center gap-3">

            <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 text-sm text-gray-600 shadow-sm">
              20 апр — 20 мая 2026
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 text-sm text-gray-600 shadow-sm">
              Все подразделения
            </div>

            <div className="text-sm text-gray-400">
              Обновлено: 10:30
            </div>

          </div>

        </div>

        {/* KPI */}
        <div className="grid grid-cols-5 gap-4 mb-5">

          <StatCard
            title="Индекс вовлечённости"
            value="74%"
            change="6%"
            miniColor="bg-green-400"
          />

          <StatCard
            title="Средний уровень стресса"
            value="5.6"
            change="1.2"
            miniColor="bg-red-400"
          />

          <StatCard
            title="Сотрудники в зоне риска"
            value="18%"
            change="4%"
            miniColor="bg-yellow-400"
          />

          <StatCard
            title="Участие в опросах"
            value="82%"
            change="12%"
            miniColor="bg-blue-400"
          />

          <StatCard
            title="NPS команды"
            value="+42"
            change="8"
            miniColor="bg-violet-400"
          />

        </div>

        {/* Main section */}
        <div className="grid grid-cols-12 gap-4 mb-5">

          {/* Engagement */}
          <div className="col-span-6 bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm">

            <div className="flex justify-between items-center mb-4">

              <h3 className="text-[20px] font-semibold text-gray-900">
                Динамика вовлечённости
              </h3>

              <div className="bg-gray-100 rounded-xl px-3 py-2 text-xs text-gray-600">
                Неделя
              </div>

            </div>

            <div className="h-[240px]">

              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={engagementData}>

                  <XAxis
                    dataKey="name"
                    stroke="#9ca3af"
                    tick={{ fontSize: 12 }}
                  />

                  <YAxis
                    stroke="#9ca3af"
                    tick={{ fontSize: 12 }}
                  />

                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="prev"
                    stroke="#cbd5e1"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{
                      r: 4,
                      fill: "#2563eb",
                    }}
                  />

                </LineChart>
              </ResponsiveContainer>

            </div>

          </div>

          {/* Departments */}
          <div className="col-span-4 bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm">

            <h3 className="text-[20px] font-semibold text-gray-900 mb-6">
              Распределение по состоянию команды
            </h3>

            <div className="space-y-4">

              {[
                ["Разработка", 78, "6.2", "22%", "bg-green-400"],
                ["Аналитика", 62, "7.1", "31%", "bg-yellow-400"],
                ["Маркетинг", 76, "4.8", "15%", "bg-green-400"],
                ["Продажи", 81, "4.3", "11%", "bg-green-400"],
                ["Поддержка", 73, "5.6", "18%", "bg-blue-400"],
                ["HR", 85, "3.9", "9%", "bg-green-400"],
              ].map(([name, value, stress, risk, color]) => (

                <div key={name}>

                  <div className="grid grid-cols-4 gap-2 mb-2 text-[13px]">

                    <div className="text-gray-700">
                      {name}
                    </div>

                    <div className="font-medium">
                      {value}%
                    </div>

                    <div className="text-gray-500">
                      {stress}
                    </div>

                    <div className="text-gray-500">
                      {risk}
                    </div>

                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div
                      className={`${color} h-2.5 rounded-full`}
                      style={{ width: `${value}%` }}
                    />
                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Risk */}
          <div className="col-span-2 bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm flex flex-col">

            <h3 className="text-[20px] font-semibold text-gray-900 mb-4">
              Уровень риска
            </h3>

            <div className="flex-1 flex items-center justify-center">

              <div className="relative w-[170px] h-[170px]">

                <div className="absolute inset-0 rounded-full border-[16px] border-[#fde68a]" />

                <div className="absolute inset-0 rounded-full border-[16px] border-transparent border-t-[#ef4444] rotate-45" />

                <div className="absolute inset-[22px] bg-white rounded-full flex flex-col items-center justify-center">

                  <div className="text-[48px] font-bold text-gray-900 leading-none">
                    38%
                  </div>

                  <div className="text-gray-500 text-sm mt-2">
                    Средний риск
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Second row */}
        <div className="grid grid-cols-12 gap-4 mb-5">

          {/* Participation */}
          <div className="col-span-3 bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm">

            <h3 className="text-[20px] font-semibold text-gray-900 mb-4">
              Участие сотрудников
            </h3>

            <div className="h-[190px]">

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>

                  <Pie
                    data={participationData}
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {participationData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                </PieChart>
              </ResponsiveContainer>

            </div>

            <div className="text-center -mt-2">

              <h4 className="text-[42px] font-bold text-gray-900 leading-none">
                82%
              </h4>

              <p className="text-gray-500 text-sm mt-2">
                приняли участие
              </p>

            </div>

          </div>

          {/* Stress */}
          <div className="col-span-3 bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm">

            <h3 className="text-[20px] font-semibold text-gray-900 mb-6">
              Распределение уровня стресса
            </h3>

            <div className="space-y-5">

              {[
                ["Низкий", "28%", "bg-green-400"],
                ["Умеренный", "46%", "bg-yellow-400"],
                ["Высокий", "18%", "bg-orange-400"],
                ["Критический", "8%", "bg-red-400"],
              ].map(([label, value, color]) => (

                <div key={label}>

                  <div className="flex justify-between mb-2 text-sm">

                    <span className="text-gray-700">
                      {label}
                    </span>

                    <span className="font-semibold">
                      {value}
                    </span>

                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div
                      className={`${color} h-2.5 rounded-full`}
                      style={{ width: value }}
                    />
                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Stress graph */}
          <div className="col-span-3 bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm">

            <div className="flex justify-between items-center mb-4">

              <h3 className="text-[20px] font-semibold text-gray-900">
                Динамика стресса
              </h3>

              <div className="bg-gray-100 rounded-xl px-3 py-2 text-xs text-gray-600">
                Неделя
              </div>

            </div>

            <div className="h-[200px]">

              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stressData}>

                  <XAxis
                    dataKey="name"
                    stroke="#9ca3af"
                    tick={{ fontSize: 12 }}
                  />

                  <YAxis
                    stroke="#9ca3af"
                    tick={{ fontSize: 12 }}
                  />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#fb7185"
                    fill="#fecdd3"
                    strokeWidth={2}
                  />

                </AreaChart>
              </ResponsiveContainer>

            </div>

          </div>

          {/* Factors */}
          <div className="col-span-3 bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm">

            <h3 className="text-[20px] font-semibold text-gray-900 mb-6">
              Топ факторов стресса
            </h3>

            <div className="space-y-5">

              {[
                ["Рабочая нагрузка", "73%"],
                ["Дедлайны", "58%"],
                ["Коммуникация", "41%"],
                ["Баланс работы", "38%"],
                ["Неопределённость", "29%"],
              ].map(([label, value]) => (

                <div key={label}>

                  <div className="flex justify-between mb-2 text-sm">

                    <span className="text-gray-700">
                      {label}
                    </span>

                    <span className="font-semibold">
                      {value}
                    </span>

                  </div>

                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-pink-400 h-2 rounded-full"
                      style={{ width: value }}
                    />
                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Comments */}
        <div className="bg-white rounded-[24px] p-5 border border-gray-100 shadow-sm">

          <h3 className="text-[28px] font-semibold text-gray-900 mb-6">
            Комментарии сотрудников
          </h3>

          <div className="grid grid-cols-4 gap-4">

            <CommentCard
              name="Иван Петров"
              role="Аналитик"
              text="В последнее время ощущаю высокий уровень нагрузки."
              badge="Аналитика"
              badgeColor="bg-green-100 text-green-700"
            />

            <CommentCard
              name="Ольга Смирнова"
              role="Менеджер проектов"
              text="Не хватает живого общения внутри команды."
              badge="Разработка"
              badgeColor="bg-blue-100 text-blue-700"
            />

            <CommentCard
              name="Дмитрий Кузнецов"
              role="Разработчик"
              text="Сложно соблюдать баланс между работой и личной жизнью."
              badge="Разработка"
              badgeColor="bg-green-100 text-green-700"
            />

            <CommentCard
              name="Анна Васильева"
              role="Поддержка"
              text="Команда поддерживает и помогает адаптироваться."
              badge="Поддержка"
              badgeColor="bg-orange-100 text-orange-700"
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;