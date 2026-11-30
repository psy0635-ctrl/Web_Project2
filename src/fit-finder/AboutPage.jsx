import { GUIDE_HASH } from './routes';

const aboutVideo = 'https://assets.awwwards.com/awards/element/2025/09/68da7f85ac54e502747940.mp4';
const repositoryUrl = 'https://github.com/psy0635-ctrl/Web_Project2';

const overview = [
    {
        title: 'Project Goal',
        description: '체형별로 어울리는 실루엣과 피해야 할 핏을 안내하여, 사용자가 온라인 쇼핑과 코디 선택에서 실패를 줄일 수 있도록 돕는 것이 목표입니다.',
    },
    {
        title: 'Why This Topic?',
        description: '옷을 살 때 “왜 나에게는 안 어울릴까?”라는 고민에서 시작했습니다. FIT FINDER는 체형을 숨기기보다, 나에게 맞는 균형을 찾도록 돕습니다.',
    },
    {
        title: 'Main Features',
        description: '홈에서 체형을 진단하고 Guide에서 추천·비추천 핏을 비교할 수 있습니다. Tips에서 실전 코디를 확인하고 같은 체형의 가이드 카드로 바로 이동할 수 있습니다.',
    },
];

const designKeywords = ['Dark Tone', 'Glass Card', 'Fashion Mood', 'Hover Interaction', 'Grid Layout'];

const technologies = [
    ['React', '함수형 페이지와 공통 메뉴, 반복 카드 구성'],
    ['React 상태', '퀴즈 응답과 카드별 핏 전환'],
    ['CSS', '다크 톤과 카드 디자인'],
    ['CSS Grid', '체형 카드와 정보 카드 배치'],
    ['해시 주소', '화면 전환과 해당 체형 카드 이동'],
    ['localStorage', '즐겨찾기 저장과 새로고침 후 복원'],
];

export default function AboutPage() {
    return (
        <main className="about-page">
            <section className="about-hero-bg" aria-labelledby="fit-finder-about-title">
                <video autoPlay muted loop playsInline aria-hidden="true">
                    <source src={aboutVideo} type="video/mp4" />
                </video>
                <div className="about-hero-layer" aria-hidden="true" />
                <div className="about-hero-content">
                    <p>ABOUT PROJECT</p>
                    <h2 id="fit-finder-about-title">Fit is not size.<br />Fit is balance.</h2>
                    <span>FIT FINDER는 사용자가 자신의 체형에 맞는 옷의 실루엣을 쉽게 이해하고, 추천 핏과 피해야 할 핏을 한눈에 확인할 수 있도록 만든 체형별 패션 가이드 웹사이트입니다.</span>
                    <div className="about-buttons">
                        <a href={GUIDE_HASH}>View Guide →</a>
                        <a href={repositoryUrl}>GitHub →</a>
                    </div>
                </div>
            </section>
            <section className="about-info-final" aria-label="프로젝트 소개">
                {overview.map(({ title, description }, index) => (
                    <article key={title}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </article>
                ))}
            </section>
            <section className="about-design-point" aria-labelledby="fit-finder-design-title">
                <div>
                    <p>DESIGN POINT</p>
                    <h3 id="fit-finder-design-title">Dark Glassmorphism UI</h3>
                    <span>전체 디자인은 다크 톤과 유리처럼 투명한 카드 효과를 활용해 패션 아카이브의 분위기를 표현했습니다.</span>
                </div>
                <div className="design-keywords">
                    {designKeywords.map(keyword => <span key={keyword}>{keyword}</span>)}
                </div>
            </section>
            <section className="about-tech-final" aria-labelledby="fit-finder-tech-title">
                <div className="tech-title">
                    <p>TECH STACK</p>
                    <h3 id="fit-finder-tech-title">React + CSS + JavaScript</h3>
                    <span>1학기 HTML 과제의 네 화면을 React 함수형 컴포넌트로 옮겼습니다. 진단, 핏 비교, 즐겨찾기는 화면 상태와 사용자 입력에 따라 갱신됩니다.</span>
                </div>
                <div className="tech-grid">
                    {technologies.map(([name, description]) => (
                        <div key={name}><strong>{name}</strong><p>{description}</p></div>
                    ))}
                </div>
            </section>
        </main>
    );
}
