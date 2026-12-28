import Javeriana from '@assets/img/brands/javeriana.webp';
import Icesi from '@assets/img/brands/icesi.webp';

import Alcaldia from '@assets/img/brands/alcaldia-cali.svg';
import IEI from '@assets/img/brands/iei.svg';
import MOE from '@assets/img/brands/moe.svg';
import Wibx from '@assets/img/brands/wibx.svg';
import Birdi from '@assets/img/brands/birdi.svg';
import EricssonSvg from '@assets/img/brands/ericsson.svg';

export const experienceTabs = [
	{
		icon: 'uil-briefcase-alt',
		tabTarget: '#work',
	},
	{
		icon: 'uil-graduation-cap',
		tabTarget: '#education',
	},
];

export const educationData = [
	{
		image: {
			src: Icesi,
			alt: 'Universidad ICESI Logo',
			height: 35,
			width: 35,
		},
		organization: 'Universidad ICESI',
		link: '/education/icesi',
	},
	{
		image: {
			src: Javeriana,
			alt: 'Pontificia Universidad Javeriana Logo',
			height: 35,
			width: 35,
		},
		organization: 'Pontificia Universidad Javeriana',
		link: '/education/javeriana',
	},
];

export const workData = [
	// Most recent first: the timeline opens centered on the latest job and
	// the user scrolls back through progressively older roles.
	{
		image: {
			svg: EricssonSvg,
			alt: 'Ericsson Logo',
			height: 35,
			width: 35,
		},
		organization: 'Ericsson',
		summary: {
			en: 'UI/UX development across two key telecom projects.',
			es: 'Desarrollo UI/UX en dos proyectos clave de telecomunicaciones.',
			'pt-br': 'Desenvolvimento UI/UX em dois projetos-chave de telecomunicações.',
		},
		link: '/case-studies/ericsson',
	},
	{
		image: {
			svg: Wibx,
			alt: 'Wibx Company Logo',
			height: 35,
			width: 35,
		},
		organization: 'Wibx Company',
		summary: {
			en: 'First role after my career change: AR filters, system design, back-office tooling and landing pages.',
			es: 'Mi primer rol tras el cambio de carrera: filtros AR, diseño de sistemas, back-office y landing pages.',
			'pt-br':
				'Primeiro papel após a mudança de carreira: filtros de RA, design de sistemas, back-office e landing pages.',
		},
		link: '/case-studies/wibx',
	},
	{
		image: {
			svg: Birdi,
			tone: 'birdi',
			alt: 'BirdiRx Logo',
			height: 35,
			width: 35,
		},
		organization: 'BirdiRx',
		summary: {
			en: 'US healthcare frontend: my first English-language project, from zero to HIPAA fluency.',
			es: 'Frontend de salud en EE. UU.: mi primer proyecto en inglés, de cero a dominar HIPAA.',
			'pt-br':
				'Frontend de saúde nos EUA: meu primeiro projeto em inglês, do zero ao domínio de HIPAA.',
		},
		link: '/case-studies/birdi',
	},
	{
		image: {
			svg: IEI,
			tone: 'iei',
			alt: 'IEI | Instituto de Estudios Interculturales Logo',
			height: 35,
			width: 35,
		},
		organization: 'Instituto de Estudios Interculturales',
		summary: {
			en: 'Social research on intercultural education and community development across the Pacific region.',
			es: 'Investigación social en educación intercultural y desarrollo comunitario en la región Pacífica.',
			'pt-br':
				'Pesquisa social em educação intercultural e desenvolvimento comunitário na região do Pacífico.',
		},
		link: '/case-studies/iei',
	},
	{
		image: {
			src: Alcaldia,
			alt: 'Alcaldia de Cali Logo',
			height: 35,
			width: 33,
		},
		organization: 'Alcaldia de Cali',
		summary: {
			en: 'Delivery Unit member tracking the city’s development plan and flagship projects.',
			es: 'Miembro de la Delivery Unit, haciendo seguimiento al plan de desarrollo y proyectos insignia de la ciudad.',
			'pt-br':
				'Membro da Delivery Unit, monitorando o plano de desenvolvimento e os projetos emblemáticos da cidade.',
		},
		link: '/case-studies/alcaldia',
	},
	{
		image: {
			svg: MOE,
			alt: 'MOE | Misión de Observación Electoral Logo',
			height: 35,
			width: 35,
		},
		organization: 'Misión de Observación Electoral (MOE)',
		summary: {
			en: 'Electoral observation research for transparency and citizen oversight of democracy.',
			es: 'Investigación en observación electoral para la transparencia y el control ciudadano de la democracia.',
			'pt-br':
				'Pesquisa em observação eleitoral pela transparência e controle cidadão da democracia.',
		},
		link: '/case-studies/moe',
	},
];
