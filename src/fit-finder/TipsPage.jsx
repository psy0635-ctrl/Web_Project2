import { bodyTypes } from './bodyTypes';
import { guideCardLink } from './routes';

const tipsByType = {
    triangle: {
        title: '하체가 고민이라면?',
        description: '시선을 상체로 올려 전체 균형을 맞추는 것이 핵심입니다.',
        tags: ['밝은 상의', '어깨 라인', 'A라인'],
        wear: '상체 포인트, 어두운 하의',
        avoid: '스키니진, 밝은 하의',
    },
    inverted: {
        title: '어깨가 넓어 보인다면?',
        description: '하체에 볼륨을 더해서 상체와 하체의 균형을 맞춰보세요.',
        tags: ['와이드 팬츠', 'A라인 하의', 'V넥'],
        wear: '하체 볼륨, 심플한 상의',
        avoid: '어깨 패드, 퍼프 소매',
    },
    rectangle: {
        title: '실루엣이 밋밋하다면?',
        description: '허리선을 만들어주면 직선형 체형도 훨씬 입체적으로 보입니다.',
        tags: ['벨트', '크롭 자켓', '하이웨스트'],
        wear: '허리 강조, 랩 스타일',
        avoid: '박스핏, 통짜 원피스',
    },
    hourglass: {
        title: '비율이 좋은 체형이라면?',
        description: '장점인 허리 라인을 가리지 않는 스타일이 가장 잘 어울립니다.',
        tags: ['슬림핏', '벨티드 자켓', '랩 원피스'],
        wear: '허리선 강조, 하이웨스트',
        avoid: '과한 오버핏, 박시핏',
    },
    round: {
        title: '상체가 답답해 보인다면?',
        description: '세로 라인을 만들어주면 전체 실루엣이 더 길고 슬림해 보입니다.',
        tags: ['롱 아우터', 'V넥', '스트레이트 팬츠'],
        wear: '세로 라인, 여유핏',
        avoid: '짧은 상의, 두꺼운 니트',
    },
    trapezoid: {
        title: '균형 잡힌 체형이라면?',
        description: '과한 디자인보다 깔끔한 핏을 유지하는 것이 가장 세련됩니다.',
        tags: ['테일러드', '셋업', '스트레이트핏'],
        wear: '정돈된 실루엣, 기본핏',
        avoid: '과한 루즈핏, 긴 상의',
    },
};

function TipCard({ type, tip }) {
    return (
        <a href={guideCardLink(type.id)} className="easy-tip-card">
            <div className="tip-top">
                <span>{type.number}</span>
                <strong>{type.name.toUpperCase()}</strong>
            </div>
            <h3>{tip.title}</h3>
            <p>{tip.description}</p>
            <div className="tip-tags">
                {tip.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
            <div className="tip-do-dont">
                <div><h4 lang="en">DO</h4><p>{tip.wear}</p></div>
                <div><h4 lang="en">DON'T</h4><p>{tip.avoid}</p></div>
            </div>
            <em>Guide에서 자세히 보기 →</em>
        </a>
    );
}

export default function TipsPage() {
    return (
        <main className="tips-page">
            <section className="tips-hero" aria-labelledby="fit-finder-tips-title">
                <p>STYLE TIPS</p>
                <h2 id="fit-finder-tips-title">Easy rules for better fit.</h2>
                <span>어렵게 외우지 않아도 됩니다. 체형별로 "어디에 시선을 줄지"만 알면 핏이 훨씬 좋아집니다.</span>
            </section>
            <section className="easy-tips-grid" aria-label="체형별 스타일 팁">
                {bodyTypes.map(type => <TipCard key={type.id} type={type} tip={tipsByType[type.id]} />)}
            </section>
            <section className="tips-summary" aria-labelledby="fit-finder-tips-summary">
                <p>FINAL NOTE</p>
                <h3 id="fit-finder-tips-summary">핏은 유행보다 균형에서 시작됩니다.</h3>
                <span>옷을 고를 때는 "무엇이 유행인가?"보다 "내 체형에서 어디를 강조하고 어디를 정리할 것인가?"를 먼저 생각해보세요.</span>
            </section>
        </main>
    );
}
