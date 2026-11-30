export const HOME_HASH = '#/fit-finder';
export const GUIDE_HASH = `${HOME_HASH}/guide`;
export const TIPS_HASH = `${HOME_HASH}/tips`;
export const ABOUT_HASH = `${HOME_HASH}/about`;
export const BODY_TYPE_SECTION = 'body-type';
export const QUIZ_SECTION = 'body-type-quiz';

export function guideCardLink(id) {
    return `${GUIDE_HASH}?type=${id}`;
}
