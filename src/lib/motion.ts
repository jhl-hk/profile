import { animate, createTimeline, cubicBezier, scrambleText, splitText, stagger, utils } from 'animejs';
import type { AnimationParams, TextSplitter } from 'animejs';

// Same curves as --ease-out and --ease-reveal in global.css.
export const easeOut = cubicBezier(0.23, 1, 0.32, 1);
const easeReveal = cubicBezier(0.22, 1, 0.36, 1);
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const blockDistance = 8;
const blockDuration = 700;
const lineDuration = 900;
const lineStagger = 80;
const revealStagger = 70;
const revealStaggerTotal = 420;
// global.css reveals [data-reveal] on its own at 2000ms; past this point JS leaves the page alone.
const fallbackDeadline = 1800;

const pendingReveals = new Set<HTMLElement>();
// Headings split into clipped lines; reverted to plain text once revealed.
const headingSplits = new Map<HTMLElement, TextSplitter>();
let revealObserver: IntersectionObserver | undefined;

// utils.cleanInlineStyles would restore the hidden state written by utils.set, so clear by hand.
function clearRevealStyles(target: HTMLElement): void {
	target.style.removeProperty('opacity');
	target.style.removeProperty('transform');
}

function settle(element: HTMLElement): void {
	const split = headingSplits.get(element);
	if (split) {
		headingSplits.delete(element);
		split.revert();
	}
	clearRevealStyles(element);
}

/** Split-flap tiles cycle through glyphs and land on their own text at slightly different times. */
export function flipParams(settle = 520): AnimationParams {
	return {
		innerHTML: scrambleText({ chars: 'A-Z0-9', settleRate: 18, duration: () => 280 + Math.random() * settle }),
		delay: stagger(10),
		// Each flip scrambles on its own, independent of earlier flips on the same tiles.
		composition: 'none',
	};
}

function playReveal(batch: HTMLElement[]): void {
	const step = Math.min(revealStagger, revealStaggerTotal / Math.max(batch.length - 1, 1));
	const timeline = createTimeline({ defaults: { ease: easeReveal } });
	batch.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
	batch.forEach((element, index) => {
		pendingReveals.delete(element);
		const at = index * step;
		const split = headingSplits.get(element);
		if (split) {
			timeline.add(split.lines, { translateY: '0%', duration: lineDuration, delay: stagger(lineStagger) }, at);
			return;
		}
		timeline.add(element, { opacity: 1, translateY: 0, duration: blockDuration }, at);
		if (element.dataset.reveal === 'flaps') {
			timeline.add(element.querySelectorAll('.flap:not([data-blank])'), flipParams(), at);
		}
	});
	timeline.then(() => batch.forEach(settle));
}

function prepare(element: HTMLElement, reduce: boolean): void {
	pendingReveals.add(element);
	if (reduce) {
		utils.set(element, { opacity: 0 });
		return;
	}
	if (element.dataset.reveal !== 'heading') {
		utils.set(element, { opacity: 0, translateY: blockDistance });
		return;
	}
	const split = splitText(element, { lines: { wrap: 'clip' } });
	// Runs after every re-split (resize), so lines stay hidden until the reveal plays.
	split.addEffect(({ lines }) => {
		if (pendingReveals.has(element)) utils.set(lines, { translateY: '120%' });
	});
	headingSplits.set(element, split);
}

/**
 * Reveals every `[data-reveal]` element once as it scrolls into view.
 * `data-reveal="heading"` slides each line up from behind a clip edge; other
 * values fade in and rise; `"flaps"` also flips its `.flap` tiles.
 * Reduced motion: a plain fade.
 */
export async function initReveals(): Promise<void> {
	const root = document.documentElement;
	if (root.dataset.motion !== 'pending') return;
	// Line splitting needs final font metrics.
	await document.fonts.ready;
	if (performance.now() > fallbackDeadline || !('IntersectionObserver' in window)) {
		delete root.dataset.motion;
		return;
	}

	const reduce = reducedMotion.matches;
	const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
	for (const element of targets) prepare(element, reduce);
	root.dataset.motion = 'ready';

	revealObserver = new IntersectionObserver(
		(entries) => {
			const entering = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
			if (entering.length === 0) return;
			for (const element of entering) revealObserver?.unobserve(element);
			playReveal(entering);
		},
		{ rootMargin: '0px 0px -8% 0px' },
	);
	for (const element of targets) revealObserver.observe(element);
}

/** Shows every not-yet-revealed element inside `container` immediately. */
export function settleReveals(container: ParentNode): void {
	for (const element of pendingReveals) {
		if (!container.contains(element)) continue;
		pendingReveals.delete(element);
		revealObserver?.unobserve(element);
		settle(element);
	}
}

/**
 * Animates a trigger-anchored menu in or out. Retargets from the current
 * values when interrupted. The returned promise resolves when the motion ends.
 */
export function animateMenu(menu: HTMLElement, open: boolean, fromHidden = false): Promise<unknown> {
	const reduce = reducedMotion.matches;
	const offscreen: AnimationParams = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, translateY: -4 };
	const onscreen: AnimationParams = reduce ? { opacity: 1 } : { opacity: 1, scale: 1, translateY: 0 };
	if (open && fromHidden) utils.set(menu, offscreen);
	return animate(menu, { ...(open ? onscreen : offscreen), duration: open ? 160 : 120, ease: easeOut }).then();
}
