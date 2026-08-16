import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Code2, Brain, Cpu, Users, Calendar, Zap, CheckCircle } from "lucide-react";

const projects = [
  {
    category: "웹",
    icon: Code2,
    color: "text-accent",
    items: ["스마트 병원 예약 플랫폼", "AI 개인화 쇼핑 큐레이터"],
  },
  {
    category: "AI",
    icon: Brain,
    color: "text-primary",
    items: ["음성 기반 감정 분석 AI", "의료 이미지 진단 보조 AI"],
  },
  {
    category: "임베디드",
    icon: Cpu,
    color: "text-foreground",
    items: ["스마트 홈 환경 모니터링", "자율주행 미니카 시스템"],
  },
];

const activities = [
  { icon: Zap, text: "프로젝트 및 공모전 : 웹, AI, 임베디드, 보안" },
  { icon: Brain, text: "현업 AI 활용법 스터디" },
  { icon: Code2, text: "모각코 및 코드 리뷰" },
  { icon: Users, text: "개발자로 창업준비" },
  { icon: Calendar, text: "번개 모임" },
];

const criteria = [
  "코딩하다 머리깨져도 괜찮으신 분",
  "비전공자, 취준생, 직장인 모두 가능",
  '"Hello, World" 출력 가능하신 분',
  "취업 및 창업에 관심이 있으신 분",
  "실력은 없어도 성실하신 분",
  "2주에 최소 1회는 참석 가능하신 분",
];

const specials = [
  "AI 시대에 맞는 개발 스터디",
  "실무형 프로젝트 진행",
  "포트폴리오 제작 지원",
];

export default function App() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-x-hidden"
      style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
    >
      {/* Nav */}
      <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span
            className="text-primary font-black text-xl tracking-tighter"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            💊 TYLENOL
          </span>
          <a
            href="https://web-five-azure-i3udvzobgl.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground px-5 py-2 text-sm font-bold hover:bg-accent hover:text-accent-foreground transition-colors duration-150"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            지원하기 →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="inline-block border border-primary text-primary text-xs px-3 py-1 mb-8 tracking-widest uppercase"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              신규 멤버 모집 중
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-6"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            머리 깨질때까지
            <br />
            <span className="text-primary">코딩</span>하는 모임.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-xl md:text-2xl max-w-2xl mb-12 leading-relaxed"
          >
            초보자, 비전공자도 부담없이 — 실력보다 성실함이 먼저인 개발 스터디 커뮤니티
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-start"
          >
            <a
              href="https://web-five-azure-i3udvzobgl.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-black text-lg hover:bg-accent hover:text-accent-foreground transition-colors duration-150"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              지원하기
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <div className="flex gap-6 items-center text-muted-foreground text-sm pt-4 sm:pt-5">
              <span>주 2회 이상 모임</span>
              <span className="text-border">|</span>
              <span>서울대입구 · 홍대</span>
              <span className="text-border">|</span>
              <span>분기 5,000원</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-12">
            <h2
              className="text-3xl md:text-4xl font-black tracking-tighter"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              주요 프로젝트
            </h2>
            <span
              className="text-muted-foreground text-sm hidden sm:block"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              // 진행 중인 과제들
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {projects.map((project, i) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.category}
                  className="bg-card p-8 cursor-default"
                  onMouseEnter={() => setHoveredProject(i)}
                  onMouseLeave={() => setHoveredProject(null)}
                  animate={{
                    backgroundColor: hoveredProject === i ? "#1a1a1a" : "#111111",
                  }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Icon className={`${project.color}`} size={22} />
                    <span
                      className={`${project.color} font-black text-lg tracking-tight`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {project.items.map((item) => (
                      <li key={item} className="text-foreground text-sm leading-relaxed flex gap-3">
                        <span className="text-muted-foreground mt-0.5 shrink-0">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="border-b border-border bg-secondary">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h2
            className="text-3xl md:text-4xl font-black tracking-tighter mb-12"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            그 외 활동
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activities.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-4 border border-border p-5 hover:border-primary transition-colors duration-150"
                >
                  <Icon className="text-accent shrink-0 mt-0.5" size={18} />
                  <span className="text-sm leading-relaxed">{item.text}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Criteria + Special — side by side */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-px bg-border">
            {/* Who we want */}
            <div className="bg-background p-10">
              <h2
                className="text-2xl md:text-3xl font-black tracking-tighter mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                이런 사람을 원합니다
              </h2>
              <p
                className="text-muted-foreground text-xs mb-8 tracking-widest uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // 지원 자격
              </p>
              <ul className="space-y-4">
                {criteria.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex gap-3 items-start text-sm leading-relaxed"
                  >
                    <CheckCircle className="text-primary shrink-0 mt-0.5" size={16} />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* What makes us special */}
            <div className="bg-card p-10">
              <h2
                className="text-2xl md:text-3xl font-black tracking-tighter mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                타이레놀만의
                <br />
                특별한 점
              </h2>
              <p
                className="text-muted-foreground text-xs mb-8 tracking-widest uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                // why tylenol
              </p>
              <ul className="space-y-5">
                {specials.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="border-l-2 border-accent pl-5 text-sm leading-relaxed py-1"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-10 pt-8 border-t border-border">
                <p
                  className="text-xs text-muted-foreground mb-3 tracking-widest uppercase"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  // 운영 안내
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>📍 주 2회 이상 — 서울대입구역, 홍대 (2호선)</li>
                  <li>💰 회비 5,000원 / 분기 (스터디룸 대여비)</li>
                  <li>☕ 카페 비용 개인 지불</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <p
              className="text-primary-foreground/70 text-sm tracking-widest uppercase mb-4"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              // 지금 합류하세요
            </p>
            <h2
              className="text-5xl md:text-7xl font-black text-primary-foreground leading-none tracking-tighter mb-8"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              같이 머리
              <br />
              깨져봅시다.
            </h2>
            <a
              href="https://web-five-azure-i3udvzobgl.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary-foreground text-primary px-10 py-5 font-black text-xl hover:bg-accent hover:text-accent-foreground transition-colors duration-150"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              지원 페이지로 이동
              <ArrowRight size={22} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span
            className="text-primary font-black tracking-tighter"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            💊 TYLENOL
          </span>
          <p
            className="text-muted-foreground text-xs text-center"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            코딩 소모임 타이레놀 — 머리 깨질때까지 코딩하는 모임
          </p>
          <a
            href="https://web-five-azure-i3udvzobgl.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary text-xs transition-colors"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            지원하기 →
          </a>
        </div>
      </footer>
    </div>
  );
}
