import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "diary-tasks 개인정보처리방침",
  description: "개인용 도구 diary-tasks의 개인정보처리방침",
  robots: { index: false },
};

const SECTIONS = [
  {
    title: "접근하는 정보",
    body: "Google Tasks의 목록과 할 일(제목, 마감일, 완료 여부 등)에 접근합니다.",
  },
  {
    title: "이용 목적",
    body: "할 일을 일기에 옮겨 적고, 할 일을 추가·수정·완료 처리하는 데만 씁니다.",
  },
  {
    title: "보관과 전달",
    body: "로그인 토큰과 연동 기록은 본인 컴퓨터에 저장합니다. 할 일은 본인의 노션에 기록되고, 본인이 요청하면 AI 도구(Claude)가 처리할 수 있습니다. 광고에 쓰거나 판매하지 않습니다.",
  },
  {
    title: "삭제",
    body: "Google 계정의 서드 파티 연결 설정에서 언제든 접근 권한을 해제할 수 있습니다. 저장된 토큰과 기록은 파일을 지우면 삭제됩니다.",
  },
  { title: "문의", body: "seoy1108@gmail.com" },
];

export default function PrivacyPage() {
  return (
    <div className="max-w-130 mx-auto px-6 py-16">
      <h1 className="text-base font-bold mb-1">diary-tasks 개인정보처리방침</h1>
      <p className="text-[13px] text-muted-foreground mb-6">시행일 2026-12-28</p>
      <p className="text-[15px] leading-[1.7] text-muted-foreground mb-10">
        diary-tasks는 박서영이 혼자 쓰는 개인용 도구입니다. Google Tasks의 할 일을 본인의 노션 일기와 연동합니다.
      </p>
      {SECTIONS.map(({ title, body }) => (
        <section key={title} className="mb-8">
          <h2 className="text-sm font-medium mb-2">{title}</h2>
          <p className="text-[15px] leading-[1.7] text-muted-foreground">{body}</p>
        </section>
      ))}
    </div>
  );
}
