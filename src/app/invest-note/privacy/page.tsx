import type { Metadata } from "next";
import { Footer } from "@/components/Footer";

const URL = "https://invest-note.pixelwave.app/privacy";

export const metadata: Metadata = {
  title: "개인정보처리방침 — 투자노트",
  alternates: { canonical: URL },
};

export default function InvestNotePrivacyPage() {
  return (
    <div className="wrap">
      <h1>개인정보처리방침</h1>
      <p className="updated">
        시행일: 2026년 11월 28일 &nbsp;|&nbsp; 최종 수정: 2026년 11월 28일
      </p>

      <p>
        투자노트(이하 “서비스”)는 이용자의 개인정보를 소중히 여기며,
        「개인정보 보호법」 및 관련 법령을 준수합니다. 본 방침은 서비스가 어떤
        정보를 수집하고, 어떻게 사용하며, 어떻게 보호하는지 설명합니다.
      </p>

      <hr />

      <h2>1. 수집하는 개인정보 항목</h2>
      <table>
        <thead>
          <tr>
            <th>항목</th>
            <th>수집 방법</th>
            <th>목적</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              계정·프로필 정보
              <br />
              (이메일 주소, 이름·프로필 사진, 소셜 로그인 제공자, 이메일 인증
              여부, 가입일시, 최근 로그인 일시)
            </td>
            <td>소셜 로그인(Google, Apple, Kakao) 인증 시 자동 수집</td>
            <td>계정 식별·로그인 및 프로필 표시</td>
          </tr>
          <tr>
            <td>
              거래 기록
              <br />
              (종목명, 가격, 수량, 매매일 등)
            </td>
            <td>이용자 직접 입력 또는 증권사 거래내역 파일 업로드</td>
            <td>포트폴리오 분석 및 서비스 제공</td>
          </tr>
          <tr>
            <td>
              매매 메모
              <br />
              (매수/매도 이유, 복기 등)
            </td>
            <td>이용자 직접 입력</td>
            <td>투자 기록 관리</td>
          </tr>
          <tr>
            <td>
              서비스 이용 기록
              <br />
              (페이지 방문, 기능 이용 이벤트, 접속 IP 등)
            </td>
            <td>서비스 이용 시 분석 도구를 통해 자동 수집</td>
            <td>서비스 이용 통계 산출 및 기능 개선</td>
          </tr>
          <tr>
            <td>
              업로드 파일
              <br />
              (거래내역서 원본, 제보 첨부, 오류 신고 스크린샷)
            </td>
            <td>이용자 직접 업로드</td>
            <td>거래 기록 등록, 미지원 증권사 지원, 오류 처리</td>
          </tr>
        </tbody>
      </table>
      <p>
        서비스는 주민등록번호 등 민감정보를 수집하지 않습니다. 다만 이용자가
        거래내역 파일을 업로드하거나 제보하는 경우, 파일에 포함된 계좌번호 등
        금융정보가 함께 처리될 수 있습니다.
      </p>

      <h2>2. 개인정보의 이용 목적</h2>
      <ul>
        <li>서비스 회원 가입·관리 및 본인 확인</li>
        <li>포트폴리오 분석, 손익 계산 등 핵심 기능 제공</li>
        <li>서비스 이용 통계 산출 및 오류 개선</li>
        <li>법령상 의무 이행</li>
      </ul>

      <h2>3. 개인정보 보유 및 이용 기간</h2>
      <p>
        탈퇴 또는 삭제 요청 시 계정·계좌·거래 기록과 업로드 파일을 지체 없이
        파기합니다. 단, 관련 법령에 따라 일정 기간 보존이 요구되는 경우 해당
        기간 동안 보관 후 파기합니다.
      </p>
      <p>
        업로드 파일(일괄등록 원본, 거래내역서 제보 첨부, 오류 신고 첨부)은
        탈퇴 전이라도 업로드 후 90일이 지나면 자동 삭제됩니다.
      </p>
      <p>
        의견·오류 신고 게시글의 제목·본문과 답변은 서비스 개선 이력 관리를 위해
        작성자 정보와의 연결을 끊은 상태로 보관됩니다. 본문에 직접 입력한
        내용의 삭제를 원하면 아래 문의처로 요청할 수 있습니다.
      </p>

      <h2>4. 개인정보의 제3자 제공</h2>
      <p>
        서비스는 이용자의 개인정보를 원칙적으로 제3자에게 제공하지 않습니다.
        다만, 다음의 경우는 예외로 합니다.
      </p>
      <ul>
        <li>이용자가 명시적으로 동의한 경우</li>
        <li>법령의 규정에 의거하거나 수사 기관의 요청이 있는 경우</li>
      </ul>

      <h2>5. 개인정보 처리 위탁</h2>
      <p>서비스는 원활한 서비스 제공을 위해 아래와 같이 처리를 위탁합니다.</p>
      <table>
        <thead>
          <tr>
            <th>수탁 업체</th>
            <th>위탁 내용</th>
            <th>보유 기간</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Vultr Holdings Corporation</td>
            <td>서버 호스팅(클라우드 인프라) 운영</td>
            <td>서비스 이용 기간</td>
          </tr>
          <tr>
            <td>Google LLC</td>
            <td>Google 소셜 로그인 인증</td>
            <td>각 사 정책에 따름</td>
          </tr>
          <tr>
            <td>Apple Inc.</td>
            <td>Apple 소셜 로그인 인증</td>
            <td>각 사 정책에 따름</td>
          </tr>
          <tr>
            <td>Kakao Corp.</td>
            <td>Kakao 소셜 로그인 인증</td>
            <td>각 사 정책에 따름</td>
          </tr>
          <tr>
            <td>Cloudflare, Inc.</td>
            <td>도메인·DNS·정적 페이지 호스팅·이메일 라우팅, 파일 저장(R2)</td>
            <td>
              서비스 이용 기간
              <br />
              (파일 저장: 업로드 후 90일 또는 탈퇴 시)
            </td>
          </tr>
          <tr>
            <td>PostHog, Inc.</td>
            <td>서비스 이용 통계 분석(제품 분석)</td>
            <td>각 사 정책에 따름</td>
          </tr>
        </tbody>
      </table>

      <h2>6. 이용자의 권리와 행사 방법</h2>
      <p>이용자는 언제든지 다음의 권리를 행사할 수 있습니다.</p>
      <ul>
        <li>개인정보 열람 요청</li>
        <li>개인정보 수정·삭제 요청</li>
        <li>개인정보 처리 정지 요청</li>
        <li>서비스 탈퇴 및 계정 삭제</li>
      </ul>
      <p>권리 행사는 아래 문의처로 이메일 요청 시 지체 없이 처리합니다.</p>

      <h2>7. 개인정보의 안전성 확보 조치</h2>
      <ul>
        <li>모든 데이터 전송은 HTTPS(TLS)로 암호화</li>
        <li>애플리케이션 레벨 접근 제어를 통한 계정별 데이터 격리</li>
        <li>서버 접근 권한 최소화 및 주기적 점검</li>
      </ul>

      <h2>8. 쿠키 및 자동 수집 도구</h2>
      <p>
        서비스는 로그인 세션 유지 목적으로 기기 로컬 스토리지(localStorage)를
        사용합니다. 광고 추적 쿠키는 사용하지 않습니다.
      </p>
      <p>
        서비스 개선을 위해 제품 분석 도구인 PostHog를 사용합니다. PostHog는
        쿠키가 아닌 localStorage 기반으로 동작하며, 페이지 방문 기록과 주요
        기능 이용 이벤트, 접속 IP 등 이용 통계를 수집합니다. 이때 거래 금액,
        종목명, 수량, 계좌명, 이메일 등 민감·식별 정보는 전송 전에 제거되어
        수집되지 않으며, 화면 녹화(세션 리코딩) 및 화면 요소 자동 수집
        (autocapture) 기능은 사용하지 않습니다. 사용자는 서비스 탈퇴 시
        분석용 식별자가 함께 초기화됩니다.
      </p>

      <h2>9. 개인정보 보호책임자</h2>
      <table>
        <thead>
          <tr>
            <th>구분</th>
            <th>내용</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>성명</td>
            <td>이진우</td>
          </tr>
          <tr>
            <td>이메일</td>
            <td>
              <a href="mailto:support@pixelwave.app">support@pixelwave.app</a>
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        개인정보 침해 신고는 개인정보보호위원회(
        <a
          href="https://privacy.go.kr"
          target="_blank"
          rel="noopener noreferrer"
        >
          privacy.go.kr
        </a>
        ) 또는 한국인터넷진흥원(국번 없이 118)에 할 수 있습니다.
      </p>

      <h2>10. 방침 변경</h2>
      <p>
        본 방침이 변경될 경우 시행 7일 전에 앱 또는 본 페이지를 통해
        공지합니다. 중대한 변경의 경우 30일 전에 공지하며, 필요한 경우 이용자의
        동의를 별도로 받습니다.
      </p>

      <Footer
        siteName="pixelwave"
        links={[
          { href: "/", label: "홈" },
          { href: "/terms", label: "서비스 이용약관" },
        ]}
        supportEmail="support@pixelwave.app"
      />
    </div>
  );
}
