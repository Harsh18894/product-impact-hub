/**
 * Site paths for the redesign (docs/redesign-plan.md). Every link reads from here.
 * HOME is the homepage path used by pages other than the homepage, so "#work" becomes
 * "/#work" there; on the homepage itself components use plain "#work".
 */
export const HOME = "/";
export const CASE_STUDY_BASE = "/case-studies";

export const caseStudyPath = (slug: string) => `${CASE_STUDY_BASE}/${slug}`;
