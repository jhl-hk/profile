import { animate, createTimeline, stagger, svg, utils } from 'animejs';
import { reducedMotion } from './motion';

/**
 * Home hero: waypoints appear, then a plane flies the great-circle track on a
 * loop with the flown track drawing behind it.
 */
export function initHeroRoute(hero: HTMLElement): () => void {
	if (reducedMotion.matches) return () => {};
	const path = hero.querySelector<SVGPathElement>('[data-hero-path]');
	const plane = hero.querySelector<SVGGElement>('[data-hero-plane]');
	if (!path || !plane) return () => {};

	const waypoints = hero.querySelectorAll('[data-hero-waypoint]');
	utils.set(waypoints, { opacity: 0, scale: 0.5 });
	// Waypoints appear right after first paint, then the plane flies the great-circle track.
	const waypointAnim = animate(waypoints, { opacity: 1, scale: 1, duration: 420, delay: stagger(140, { start: 180 }), ease: 'out(3)' });

	const flight = 12000;
	const landing = 900;
	const track = svg.createDrawable(path);
	plane.removeAttribute('transform');
	utils.set(plane, { opacity: 0 });
	const routeTimeline = createTimeline({ delay: 750, loop: true, loopDelay: 1000 })
		.add(plane, { opacity: [0, 1], duration: 400, ease: 'linear' }, 0)
		.add(plane, { ...svg.createMotionPath(path), duration: flight, ease: 'inOutSine' }, 0)
		.add(track, { draw: ['0 0', '0 1'], duration: flight, ease: 'inOutSine' }, 0)
		.add(plane, { opacity: 0, duration: 500, ease: 'linear' }, flight - 200)
		// The flown track recedes into the destination before the next departure.
		.add(track, { draw: ['0 1', '1 1'], duration: landing, ease: 'inOut(2)' }, flight + 200);

	return () => {
		waypointAnim.pause();
		routeTimeline.pause();
	};
}
