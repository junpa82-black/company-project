import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "채용정보 | MAISON",
  description: "MAISON 채용정보 - MD(머천다이저) 및 다양한 포지션 모집",
}

export default function RecruitmentPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            메인으로
          </Link>

          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            채용정보
          </h1>
          <p className="text-muted-foreground text-lg mb-12">
            MAISON과 함께할 인재를 찾습니다.
          </p>

          <section className="space-y-12">
            <div className="border-b border-border pb-10">
              <h2 className="text-sm tracking-[0.3em] uppercase text-accent mb-4">
                모집 포지션
              </h2>
              <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-6">
                MD (Merchandiser / 머천다이저)
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                상품 기획부터 재고·판매 분석까지, 브랜드의 상업적 성과를 이끄는 핵심 포지션입니다.
              </p>

              <h4 className="text-base font-semibold text-foreground mb-3">
                자격 요건
              </h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                <li>대학 졸업 이상 (경력자 우대)</li>
                <li>패션·의류·텍스타일 관련 전공 또는 동일 업종 경력 2년 이상</li>
                <li>엑셀 등 데이터 분석 도구 활용 능력 (피벗, 차트, 매출 분석)</li>
                <li>트렌드·시장·경쟁사 분석 및 바잉·기획 역량</li>
                <li>원가·마진·재고 관리에 대한 이해</li>
                <li>원활한 커뮤니케이션 및 팀 협업 능력</li>
              </ul>

              <h4 className="text-base font-semibold text-foreground mt-8 mb-3">
                우대 사항
              </h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                <li>여성/남성 의류 또는 액세서리 MD 경력</li>
                <li>리테일·백화점·브랜드 매장 기획·바잉 경험</li>
                <li>해외 바잉·오프쇼룸 참가 경험</li>
                <li>영어 또는 중국어 업무 가능자</li>
              </ul>

              <h4 className="text-base font-semibold text-foreground mt-8 mb-3">
                담당 업무
              </h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                <li>시즌별 상품 기획 및 바잉 플랜 수립</li>
                <li>매출·재고·마진 분석 및 리포트 작성</li>
                <li>오더·입고·재고 관리 및 매장 배분</li>
                <li>트렌드·시장 조사 및 경쟁사 분석</li>
                <li>디자이너·생산·마케팅 팀과의 업무 협업</li>
              </ul>

              <h4 className="text-base font-semibold text-foreground mt-8 mb-3">
                근무 조건
              </h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
                <li>근무지: 서울 본사 (일부 재택 가능)</li>
                <li>근무 형태: 정규직 (수습 3개월)</li>
                <li>복리후생: 4대보험, 퇴직금, 연차, 경조사 지원 등</li>
              </ul>
            </div>

            <div className="bg-secondary rounded-lg p-8">
              <h4 className="font-semibold text-foreground mb-2">지원 방법</h4>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                이력서와 경력기술서를 아래 이메일로 보내 주시면 검토 후 연락드리겠습니다.
              </p>
              <p className="text-foreground">
                <strong>recruit@maison.example.com</strong>
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
