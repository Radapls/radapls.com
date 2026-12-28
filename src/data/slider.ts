import Wibx1 from '@assets/img/wibx/wbx_1.webp';
import Wibx2 from '@assets/img/wibx/wbx_2.webp';
import Wibx3 from '@assets/img/wibx/wbx_3.webp';
import Wibx4 from '@assets/img/wibx/wbx_4.webp';
import Wibx5 from '@assets/img/wibx/wbx_5.webp';
import Wibx6 from '@assets/img/wibx/wbx_6.webp';

import Birdi2 from '@assets/img/birdi/birdi_2.webp';
import Birdi3 from '@assets/img/birdi/birdi_3.webp';
import Birdi4 from '@assets/img/birdi/birdi_4.webp';
import Birdi5 from '@assets/img/birdi/birdi_5.webp';
import Ericsson1 from '@assets/img/ericsson/ericsson_1.webp';
import Ericsson2 from '@assets/img/ericsson/ericsson_2.webp';
import Ericsson3 from '@assets/img/ericsson/ericsson_3.webp';
import Ericsson4 from '@assets/img/ericsson/ericsson_4.webp';
import SignIn from '@assets/img/ericsson/screens/sign-in.webp';
import ValidationHub from '@assets/img/ericsson/screens/validation-hub.webp';
import Dashboard from '@assets/img/ericsson/screens/dashboard.webp';
import Timeline from '@assets/img/ericsson/screens/timeline.webp';
import Meeting from '@assets/img/ericsson/screens/meeting.webp';
import EssvtHome from '@assets/img/ericsson/screens/essvt-home.webp';
import EssvtHistory from '@assets/img/ericsson/screens/essvt-history.webp';
import Iei1 from '@assets/img/iei/iei_1.webp';
import Iei2 from '@assets/img/iei/iei_2.webp';
import Iei3 from '@assets/img/iei/iei_3.webp';

export interface Slide {
	src: string;
	/** i18n key (src/i18n/locales) */
	description: string;
}

export const wibxPhotos: Slide[] = [
	{ src: Wibx1.src, description: 'slider.wibx.landing' },
	{ src: Wibx2.src, description: 'slider.wibx.token-dashboard' },
	{ src: Wibx3.src, description: 'slider.wibx.wallet' },
	{ src: Wibx4.src, description: 'slider.wibx.marketplace' },
	{ src: Wibx5.src, description: 'slider.wibx.office' },
	{ src: Wibx6.src, description: 'slider.wibx.coin' },
];

export const birdiPhotos: Slide[] = [
	{ src: Birdi2.src, description: 'slider.birdi.medicine-cabinet' },
	{ src: Birdi3.src, description: 'slider.birdi.family-account' },
	{ src: Birdi4.src, description: 'slider.birdi.subscription' },
	{ src: Birdi5.src, description: 'slider.birdi.payment-history' },
];

export const ericssonPhotos: Slide[] = [
	{ src: Ericsson1.src, description: 'slider.ericsson.campus' },
	{ src: Ericsson2.src, description: 'slider.ericsson.breakfast' },
	{ src: Ericsson3.src, description: 'slider.ericsson.team' },
	{ src: Ericsson4.src, description: 'slider.ericsson.dinner' },
];

export const constellationScreens: Slide[] = [
	{ src: SignIn.src, description: 'slider.ericsson.signin' },
	{ src: Dashboard.src, description: 'slider.ericsson.dashboard' },
	{ src: Timeline.src, description: 'slider.ericsson.timeline' },
	{ src: Meeting.src, description: 'slider.ericsson.meeting' },
];

export const essvtScreens: Slide[] = [
	{ src: EssvtHome.src, description: 'slider.ericsson.essvt-home' },
	{ src: EssvtHistory.src, description: 'slider.ericsson.essvt-history' },
	{ src: ValidationHub.src, description: 'slider.ericsson.validation-hub' },
];

export const ieiPhotos: Slide[] = [
	{ src: Iei1.src, description: 'slider.iei.mapping' },
	{ src: Iei2.src, description: 'slider.iei.presentation' },
	{ src: Iei3.src, description: 'slider.iei.fieldwork' },
];
