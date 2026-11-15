import Wibx1 from '@assets/img/wibx/wbx_1.webp';
import Wibx2 from '@assets/img/wibx/wbx_2.webp';
import Wibx3 from '@assets/img/wibx/wbx_3.webp';
import Wibx4 from '@assets/img/wibx/wbx_4.webp';

import Birdi2 from '@assets/img/birdi/birdi_2.webp';
import Birdi3 from '@assets/img/birdi/birdi_3.webp';
import Birdi4 from '@assets/img/birdi/birdi_4.webp';
import Birdi5 from '@assets/img/birdi/birdi_5.webp';

export interface Slide {
	src: string;
	/** i18n key (src/i18n/locales) */
	description: string;
}

export const wibxPhotos: Slide[] = [
	{ src: Wibx1.src, description: 'slider.wibx-landing' },
	{ src: Wibx2.src, description: 'slider.wibx-token-dashboard' },
	{ src: Wibx3.src, description: 'slider.wibx-wallet' },
	{ src: Wibx4.src, description: 'slider.wibx-marketplace' },
];

export const birdiPhotos: Slide[] = [
	{ src: Birdi2.src, description: 'slider.birdi-medicine-cabinet' },
	{ src: Birdi3.src, description: 'slider.birdi-family-account' },
	{ src: Birdi4.src, description: 'slider.birdi-subscription' },
	{ src: Birdi5.src, description: 'slider.birdi-payment-history' },
];
