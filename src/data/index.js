import { foundationsLessons } from './lessons/foundations.js';
import { addressingLessons } from './lessons/addressing.js';
import { transportLessons } from './lessons/transport.js';
import { appLessons } from './lessons/apps.js';
import { wifi } from './lessons/wifi.js';
import { dhcp } from './lessons/dhcp.js';
import { routingAlgorithms } from './lessons/routing-algorithms.js';
import { icmpMtu } from './lessons/icmp-mtu.js';
import { ipv6 } from './lessons/ipv6.js';
import { natPortForwarding } from './lessons/nat-port-forwarding.js';
import { tcpCongestionControl } from './lessons/tcp-congestion-control.js';
import { httpVersions } from './lessons/http-versions.js';
import { cdnLoadBalancing } from './lessons/cdn-load-balancing.js';
import { networkAttacks } from './lessons/network-attacks.js';
import { firewallsVpn } from './lessons/firewalls-vpn.js';
import { networkPerformance } from './lessons/network-performance.js';
import { localize, forLang, tLabels } from '../i18n/index.js';
import viChapters from '../i18n/vi/chapters.js';
import viLessons from '../i18n/vi/lessons/index.js';

const [ethernet, arp, ipAddressing, routing] = addressingLessons;
const [tcpVsUdp, tcpReliability] = transportLessons;

const chapterSource = [
  { id: 'foundations', title: 'Foundations', icon: 'compass', lessons: foundationsLessons },
  { id: 'link', title: 'The Link Layer', icon: 'link', lessons: [ethernet, arp, wifi] },
  { id: 'network', title: 'The Network Layer', icon: 'network', lessons: [ipAddressing, dhcp, routing, routingAlgorithms, icmpMtu, ipv6] },
  { id: 'transport', title: 'The Transport Layer', icon: 'send', lessons: [tcpVsUdp, natPortForwarding, tcpReliability, tcpCongestionControl, networkPerformance] },
  { id: 'application', title: 'The Application Layer', icon: 'globe', lessons: [...appLessons.slice(0, 2), httpVersions, cdnLoadBalancing] },
  { id: 'security', title: 'Network Security', icon: 'shield', lessons: [networkAttacks, firewallsVpn] },
  { id: 'capstone', title: 'Capstone', icon: 'flag', lessons: appLessons.slice(2) }
];

/* Translated copies (or the English originals); the source above is never modified. */
export const chapters = chapterSource.map(({ lessons, ...chapter }) => ({
  ...localize(chapter, forLang(viChapters)),
  lessons: lessons.map((lesson) => localize(lesson, forLang(viLessons[lesson.id])))
}));

export const lessons = chapters.flatMap((chapter) => chapter.lessons);
export const totalSteps = lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0);

export function getLesson(id) { return lessons.find((lesson) => lesson.id === id); }
export function getLessonIndex(id) { return lessons.findIndex((lesson) => lesson.id === id); }
export function getChapter(lessonId) {
  return chapters.find((chapter) => chapter.lessons.some((lesson) => lesson.id === lessonId));
}
export function nextLesson(id) {
  const i = getLessonIndex(id);
  return i >= 0 && i < lessons.length - 1 ? lessons[i + 1] : null;
}
export function prevLesson(id) {
  const i = getLessonIndex(id);
  return i > 0 ? lessons[i - 1] : null;
}
const kindLabelSource = {
  concept: 'Concept', how: 'How it works', depth: 'Under the hood', example: 'Example',
  tradeoff: 'Trade-off', problem: 'Problem', recap: 'Recap'
};
export const kindLabels = tLabels(kindLabelSource);