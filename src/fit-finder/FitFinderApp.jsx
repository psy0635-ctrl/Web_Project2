import { useEffect } from 'react';
import AboutPage from './AboutPage';
import { bodyTypes } from './bodyTypes';
import GuidePage from './GuidePage';
import HomePage from './HomePage';
import TipsPage from './TipsPage';
import { ABOUT_HASH, BODY_TYPE_SECTION, GUIDE_HASH, HOME_HASH, QUIZ_SECTION, TIPS_HASH } from './routes';
import './fit-finder.css';
import './fit-finder-pages.css';

const pages = [
    { path: HOME_HASH, label: 'Intro', title: 'FIT FINDER', Component: HomePage },
    { path: GUIDE_HASH, label: 'Guide', title: 'FIT FINDER - Guide', Component: GuidePage },
    { path: TIPS_HASH, label: 'Tips', title: 'FIT FINDER - Tips', Component: TipsPage },
    { path: ABOUT_HASH, label: 'About', title: 'FIT FINDER - About', Component: AboutPage },
];

export default function FitFinderApp({ path, search }) {
    const activePage = pages.find(page => page.path === path) ?? pages[0];
    const { path: activePath, title, Component } = activePage;
    const params = new URLSearchParams(path === activePath ? search : undefined);
    let targetId;

    if (activePath === GUIDE_HASH) {
        const type = params.get('type');
        targetId = bodyTypes.find(({ id }) => id === type)?.id;
    } else if (activePath === HOME_HASH) {
        const section = params.get('section');
        targetId = [BODY_TYPE_SECTION, QUIZ_SECTION].find(id => id === section);
    }

    useEffect(() => {
        const previousTitle = document.title;
        document.title = title;
        return () => { document.title = previousTitle; };
    }, [title]);

    useEffect(() => {
        const target = targetId && document.getElementById(targetId);
        if (target) {
            target.focus({ preventScroll: true });
            target.scrollIntoView({ block: 'start' });
        } else {
            window.scrollTo(0, 0);
        }
    }, [activePath, targetId]);

    return (
        <div className="fit-finder" lang="ko">
            <header className="ff-header">
                <h1><a href={HOME_HASH}>FIT FINDER</a></h1>
                <nav aria-label="FIT FINDER">
                    {pages.map(page => (
                        <a
                            key={page.path}
                            href={page.path}
                            aria-current={page.path === activePath ? 'page' : undefined}
                            onClick={page.path === HOME_HASH ? () => window.scrollTo(0, 0) : undefined}
                        >
                            {page.label}
                        </a>
                    ))}
                </nav>
            </header>
            <Component targetId={targetId} />
            {activePath !== HOME_HASH && <footer className="footer">© 2026 FIT FINDER</footer>}
        </div>
    );
}
