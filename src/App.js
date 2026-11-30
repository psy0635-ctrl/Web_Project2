import { useSyncExternalStore } from 'react';
import FitFinderApp from './fit-finder/FitFinderApp';

function subscribeToHash(listener) {
    window.addEventListener('hashchange', listener);
    return () => window.removeEventListener('hashchange', listener);
}

function getHash() {
    return window.location.hash;
}

export default function App() {
    const [path, search] = useSyncExternalStore(subscribeToHash, getHash).split('?');

    return <FitFinderApp path={path} search={search} />;
}
