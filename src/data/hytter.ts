// Fiktive hytter (Demo). Endre innholdet her, så oppdateres hytter-siden automatisk.
import type { ImageMetadata } from 'astro';

import fjordbuImage from '../assets/images/fjordbu-rod-hytte-ved-fjorden.jpg';
import nordlyshyttaImage from '../assets/images/nordlyshytta-stue-med-peis.jpg';
import takeheimImage from '../assets/images/takeheim-hytte-i-take.jpg';
import baerstuaImage from '../assets/images/baerstua-badstue-ved-fjellvann.jpg';

export interface Cabin {
	/** Unik id i URL-en, for eksempel /kontakt?hytte=fjordbu (små bokstaver, uten æ/ø/å) */
	slug: string;
	name: string;
	image: ImageMetadata;
	/** Norsk alt-tekst som beskriver bildet */
	alt: string;
	bedrooms: number;
	beds: number;
	/** 3–4 fasiliteter som vises som små merkelapper */
	amenities: string[];
	/** Laveste pris per natt i kroner */
	priceFrom: number;
}

export const cabins: Cabin[] = [
	{
		slug: 'fjordbu',
		name: 'Fjordbu',
		image: fjordbuImage,
		alt: 'Rød trehytte med torvtak på en steinete strand ved en stille fjord, med grønne fjell i skyer',
		bedrooms: 2,
		beds: 4,
		amenities: ['Badstue', 'Vedovn', 'Robåt', 'Fiskeutstyr'],
		priceFrom: 1450,
	},
	{
		slug: 'nordlyshytta',
		name: 'Nordlyshytta',
		image: nordlyshyttaImage,
		alt: 'Lun stue med vedovn, sofa med saueskinn og store vinduer mot nordlys over en snødekt fjord',
		bedrooms: 3,
		beds: 6,
		amenities: ['Peis', 'Panoramavinduer', 'Boblebad'],
		priceFrom: 1950,
	},
	{
		slug: 'takeheim',
		name: 'Tåkeheim',
		image: takeheimImage,
		alt: 'Svart trehytte med terrasse i en lyngkledd fjellside, med tåke over fjorden nedenfor',
		bedrooms: 1,
		beds: 2,
		amenities: ['Vedovn', 'Terrasse med fjordutsikt', 'Turstier fra døra'],
		priceFrom: 1200,
	},
	{
		slug: 'baerstua',
		name: 'Bærstua',
		image: baerstuaImage,
		alt: 'Badstue i lyst tre med vedovn og vindu mot et fjellvann omgitt av høstfargede bjørker',
		bedrooms: 2,
		beds: 5,
		amenities: ['Badstue', 'Kajakk', 'Grillhytte', 'Peis'],
		priceFrom: 1650,
	},
];
