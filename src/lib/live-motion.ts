import { animate, createTimeline, stagger, svg, utils } from 'animejs';
import { reducedMotion } from './motion';

/**
 * Home hero: waypoints appear, then a plane flies the great-circle track on a
 * loop with the flown track drawing behind it.
 */
export function initHeroRoute(hero: HTMLElement): void {
	if (reducedMotion.matches) return;
	const path = hero.querySelector<SVGPathElement>('[data-hero-path]');
	const plane = hero.querySelector<SVGGElement>('[data-hero-plane]');
	if (!path || !plane) return;

	const waypoints = hero.querySelectorAll('[data-hero-waypoint]');
	utils.set(waypoints, { opacity: 0, scale: 0.3 });
	// The map joins after the hero copy has revealed: waypoints, then the route.
	animate(waypoints, { opacity: 1, scale: 1, duration: 500, delay: stagger(300, { start: 900 }), ease: 'out(3)' });

	const flight = 12000;
	const landing = 900;
	const track = svg.createDrawable(path);
	plane.removeAttribute('transform');
	utils.set(plane, { opacity: 0 });
	createTimeline({ delay: 1900, loop: true, loopDelay: 1000 })
		.add(plane, { opacity: [0, 1], duration: 400, ease: 'linear' }, 0)
		.add(plane, { ...svg.createMotionPath(path), duration: flight, ease: 'inOutSine' }, 0)
		.add(track, { draw: ['0 0', '0 1'], duration: flight, ease: 'inOutSine' }, 0)
		.add(plane, { opacity: 0, duration: 500, ease: 'linear' }, flight - 200)
		// The flown track recedes into the destination before the next departure.
		.add(track, { draw: ['0 1', '1 1'], duration: landing, ease: 'inOut(2)' }, flight + 200);
}
