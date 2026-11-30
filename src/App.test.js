import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import ProfileCard from './13/ProfileCard';
import DarkOrLight from './14/DarkOrLight';
import FashionHome from './fashion-home/FashionHome';
import ShoppingLanding, { THEME_KEY } from './shopping-landing/ShoppingLanding';
import { ABOUT_HASH, GUIDE_HASH, HOME_HASH, TIPS_HASH } from './fit-finder/routes';

beforeEach(() => {
    localStorage.removeItem(THEME_KEY);
});

afterEach(() => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    localStorage.removeItem(THEME_KEY);
});

test('renders shopping landing and switches light and dark themes', () => {
    const { container } = render(<ShoppingLanding />);
    const toggle = screen.getByRole('button', { name: '다크 모드' });
    const page = container.querySelector('.shopping-landing');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('The Shopping Edit');
    expect(screen.getAllByRole('article')).toHaveLength(6);
    expect(page).toHaveAttribute('data-theme', 'light');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(toggle);
    expect(page).toHaveAttribute('data-theme', 'dark');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(localStorage.getItem(THEME_KEY)).toBe('dark');

    fireEvent.click(toggle);
    expect(page).toHaveAttribute('data-theme', 'light');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
});

test('restores the saved theme when the page is opened again', () => {
    const first = render(<ShoppingLanding />);
    fireEvent.click(screen.getByRole('button', { name: '다크 모드' }));
    first.unmount();
    const second = render(<ShoppingLanding />);
    expect(second.container.querySelector('.shopping-landing')).toHaveAttribute('data-theme', 'dark');
});

test('filters products and switches between grid and list', () => {
    const { container } = render(<ShoppingLanding />);
    fireEvent.click(screen.getByRole('button', { name: '니트웨어' }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.getByRole('status')).toHaveTextContent('02 PRODUCTS');
    fireEvent.click(screen.getByRole('button', { name: '목록 보기' }));
    expect(container.querySelector('.mode-cards')).toHaveClass('mode-list');
    fireEvent.click(screen.getByRole('button', { name: '카드 보기' }));
    expect(container.querySelector('.mode-cards')).toHaveClass('mode-grid');
    fireEvent.click(screen.getByRole('button', { name: '전체 보기' }));
    expect(screen.getAllByRole('article')).toHaveLength(6);
});

test('opens actual product details and returns to the selected category', () => {
    render(<ShoppingLanding />);
    fireEvent.click(screen.getByRole('button', { name: '니트웨어' }));
    fireEvent.click(screen.getByRole('button', { name: '캐시미어크루넥스웨터 상세 보기' }));
    expect(screen.getByRole('heading', { name: '캐시미어크루넥스웨터' })).toBeInTheDocument();
    expect(screen.getByText('485318')).toBeInTheDocument();
    expect(screen.getByText('캐시미어 100%')).toBeInTheDocument();
    expect(screen.getByText('129,000원')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /공식 상품 페이지 보기/ })).toHaveAttribute('href',
        'https://store-kr.uniqlo.com/kr/ko/products/E465734-000/00?colorDisplayCode=03');
    fireEvent.click(screen.getByRole('button', { name: /상품 목록으로/ }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
});

test('handles a failed image without hiding the product', () => {
    render(<ShoppingLanding />);
    fireEvent.error(screen.getByRole('img', { name: /더블페이스릴랙스롱코트 BLACK/ }));
    expect(screen.getByRole('img', { name: '더블페이스릴랙스롱코트 사진 불러오기 실패' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '더블페이스릴랙스롱코트 상세 보기' }));
    expect(screen.getByText('487423')).toBeInTheDocument();
});

test('renders the fashion homepage and switches from dark to light and back', () => {
    render(
        <DarkOrLight initialTheme="dark">
            <FashionHome section="" />
        </DarkOrLight>
    );

    const toggle = screen.getByRole('button', { name: '어두운 테마' });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Find your\s*own fit/);
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('link', { name: '내 체형 진단하기' }))
        .toHaveAttribute('href', '#/fit-finder?section=body-type-quiz');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
});

test('renders seven stay cards and lets each favorite be toggled independently', () => {
    render(<ProfileCard />);

    expect(screen.getAllByRole('article')).toHaveLength(7);
    const firstFavorite = screen.getByRole('button', { name: '해운대 라운지 찜하기' });
    const secondFavorite = screen.getByRole('button', { name: '광안 모닝하우스 찜하기' });

    fireEvent.click(firstFavorite);
    expect(firstFavorite).toHaveAttribute('aria-pressed', 'true');
    expect(secondFavorite).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(firstFavorite);
    expect(firstFavorite).toHaveAttribute('aria-pressed', 'false');
});

describe('FIT FINDER entry routes', () => {
    beforeEach(() => {
        jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    test.each(['', HOME_HASH, '#/shopping', '#/fashion-home'])('renders the FIT FINDER home at %j', (hash) => {
        window.history.replaceState(null, '', '/' + hash);
        render(<App />);

        expect(screen.getByRole('heading', { name: /Find the fit\s*that fits you\./ })).toBeInTheDocument();
        const menu = within(screen.getByRole('navigation', { name: 'FIT FINDER' }));
        expect(menu.getAllByRole('link').map(link => link.textContent)).toEqual(['Intro', 'Guide', 'Tips', 'About']);
        const intro = menu.getByRole('link', { name: 'Intro' });
        expect(intro).toHaveAttribute('href', HOME_HASH);
        expect(intro).toHaveAttribute('aria-current', 'page');
    });

    test('loads the guide directly and returns to the FIT FINDER home on a hash change', () => {
        window.history.replaceState(null, '', GUIDE_HASH);
        render(<App />);

        expect(screen.getByRole('heading', { name: 'Find your best fit.' })).toBeInTheDocument();
        expect(screen.getAllByRole('article')).toHaveLength(6);

        window.history.replaceState(null, '', HOME_HASH);
        fireEvent(window, new HashChangeEvent('hashchange'));

        expect(screen.getByRole('heading', { name: /Find the fit\s*that fits you\./ })).toBeInTheDocument();
    });

    test('renders six tips with links to the matching guide cards', () => {
        window.history.replaceState(null, '', TIPS_HASH);
        render(<App />);

        expect(screen.getByRole('link', { name: 'Tips' })).toHaveAttribute('aria-current', 'page');
        const links = screen.getAllByRole('link', { name: /Guide에서 자세히 보기/ });
        expect(links.map(link => link.getAttribute('href'))).toEqual(
            ['triangle', 'inverted', 'rectangle', 'hourglass', 'round', 'trapezoid']
                .map(type => GUIDE_HASH + '?type=' + type),
        );
    });

    test('renders the project introduction with an internal guide link', () => {
        window.history.replaceState(null, '', ABOUT_HASH);
        render(<App />);

        expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
        expect(screen.getAllByRole('article')).toHaveLength(3);
        expect(screen.getByRole('heading', { name: 'React + CSS + JavaScript' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /View Guide/ })).toHaveAttribute('href', GUIDE_HASH);
        expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
            'href',
            'https://github.com/psy0635-ctrl/Web_Project2',
        );
    });
});
