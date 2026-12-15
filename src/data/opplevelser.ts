// Opplevelser på Senja (Demo). Tekstene er generelle og lover ingen konkrete turer eller priser.
import type { ImageMetadata } from 'astro';

import auroraImage from '../assets/images/nordlys-over-fjorden.jpg';
import mountainImage from '../assets/images/fjell-og-fjord-i-take.jpg';
import fishingImage from '../assets/images/fiske-fra-robat.jpg';
import kayakImage from '../assets/images/kajakk-i-bukta.jpg';
import fishingVillageImage from '../assets/images/oransje-hytter-under-fjellet.jpg';
import berriesImage from '../assets/images/rode-baer-ved-fjellvann.jpg';

export interface Activity {
	title: string;
	/** Kort, generell beskrivelse (1–2 setninger) */
	text: string;
	/** Når på året aktiviteten passer best, for eksempel "september–mars" */
	season: string;
	image: ImageMetadata;
	/** Norsk alt-tekst som beskriver bildet */
	alt: string;
}

export const activities: Activity[] = [
	{
		title: 'Nordlys',
		text: 'Mørke, klare kvelder gir gode sjanser til å se nordlyset over fjorden. Været bestemmer, så ta det som en bonus.',
		season: 'september–mars',
		image: auroraImage,
		alt: 'Grønt nordlys over snødekte fjell og en opplyst bygd ved fjorden',
	},
	{
		title: 'Fjellturer',
		text: 'Senja har mange merkede stier, fra korte turer til lengre dager i fjellet. Sjekk vær og føre før du går.',
		season: 'juni–september',
		image: mountainImage,
		alt: 'Grønne fjell i tåke over en turkis fjord med en liten bygd',
	},
	{
		title: 'Fiske i fjorden',
		text: 'Kast ut snøret fra land eller fra båt, og nyt stillheten på vannet. Husk å sette deg inn i gjeldende fiskeregler.',
		season: 'hele året',
		image: fishingImage,
		alt: 'Mann med strikkelue fisker fra en gammel trerobåt på en blank fjord mellom bratte, skogkledde fjell',
	},
	{
		title: 'Kajakk og padling',
		text: 'Rolige bukter og hvite sandstrender er fine steder å padle når været er stabilt. Bruk alltid flytevest.',
		season: 'juni–august',
		image: kayakImage,
		alt: 'To røde havkajakker i klart, turkis vann ved en hvit sandstrand under spisse fjell i kveldssol',
	},
	{
		title: 'Fiskevær og kystkultur',
		text: 'Langs kysten ligger små fiskevær med fargerike hus og lange tradisjoner. Fint å utforske i ditt eget tempo.',
		season: 'hele året',
		image: fishingVillageImage,
		alt: 'Oransje trehus ved en steinstrand under et bratt fjell',
	},
	{
		title: 'Bærtur ved fjellvann',
		text: 'Sensommeren gir bær i lyngen og rolige stunder ved fjellvannene. Ta med en boks og god tid.',
		season: 'august–september',
		image: berriesImage,
		alt: 'Røde bær i lyngen ved et stille fjellvann, med en spiss fjelltopp og skyer bak',
	},
];
