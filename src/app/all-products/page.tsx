'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function AllProductsPage() {
    const chemicals = [
        {
            id: 1,
            name: 'Anethole',
            scent: 'Sweet Anise',
            category: 'Aromatic Collection',
            color: '#A78BFA',
            bgGradient: 'from-violet-50 via-purple-50 to-fuchsia-100',
            accentColor: '#A78BFA',
            imageUrl: '/11.png',
            bgImageUrl: '/1bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 1-Methoxy-4-(1-propenyl)benzene</div>
                    <div><b>Synonyms:</b> Anethole</div>
                    <div><b>CAS No.:</b> 104-46-1</div>
                    <div><b>EINECS/ELINCS No.:</b> 203-205-5</div>
                    <div><b>Molecular Weight:</b> 148.2</div>
                    <div><b>Formula:</b> C10H12O</div>
                    <div><b>HS Code:</b> 2909.30.90</div>
                    <div><b>Flash point:</b> 91°C</div>
                    <div><b>Odour:</b> Sweet, Anise, Licorice</div>
                </div>
            ),
            applications: 'Flavours, Fragrances, Pharmaceuticals, Food, Cosmetic & Personal Care, Agriculture'
        },
        {
            id: 2,
            name: 'Evernyl',
            scent: 'Mossy Oak',
            category: 'Aromatic Collection',
            color: '#22C55E',
            bgGradient: 'from-green-50 via-lime-50 to-emerald-100',
            accentColor: '#22C55E',
            imageUrl: '/15.png',
            bgImageUrl: '/2bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> Methyl 2,4-dihydroxy-3,6-dimethylbenzoate</div>
                    <div><b>Synonyms:</b> Veramoss, Atralone</div>
                    <div><b>CAS No.:</b> 4707-47-5</div>
                    <div><b>EINECS/ELINCS No.:</b> 225-193-1</div>
                    <div><b>Molecular Weight:</b> 196.2</div>
                    <div><b>Formula:</b> C10H12O4</div>
                    <div><b>HS Code:</b> 2918.29.90</div>
                    <div><b>Flash point:</b> 148°C</div>
                    <div><b>Odour:</b> Mossy, earthy, phenolic</div>
                </div>
            ),
            applications: 'Perfumery, Oakmoss Substitute, Cosmetic'
        },
        {
            id: 3,
            name: 'Sandal mysore core',
            scent: 'Exotic Sandalwood',
            category: 'Aromatic Collection',
            color: '#D2B48C',
            bgGradient: 'from-yellow-100 via-orange-100 to-red-100',
            accentColor: '#D2B48C',
            imageUrl: '/10.png',
            bgImageUrl: '/3bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 3-Methyl-5-(2,2,3-trimethyl-3-cyclopenten-1-yl)pentan-2-ol</div>
                    <div><b>Synonyms:</b> Sandal Mysore Core</div>
                    <div><b>CAS No.:</b> 67801-20-1</div>
                    <div><b>EINECS/ELINCS No.:</b> 267-140-4</div>
                    <div><b>Molecular Weight:</b> 238.4</div>
                    <div><b>Formula:</b> C16H30O</div>
                    <div><b>HS Code:</b> 2906.19.90</div>
                    <div><b>Flash point:</b> &gt;100°C</div>
                    <div><b>Odour:</b> Rich, warm, creamy sandalwood</div>
                </div>
            ),
            applications: 'Perfumery – Fine Fragrance, Cosmetic, Personal Care Products'
        },
        {
            id: 4,
            name: 'Bacdanol',
            scent: 'Rich Sandalwood',
            category: 'Aromatic Collection',
            color: '#FBBF24',
            bgGradient: 'from-amber-50 via-yellow-50 to-orange-100',
            accentColor: '#FBBF24',
            imageUrl: '/9.png',
            bgImageUrl: '/4bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 2-Ethyl-4-(2,2,3-trimethyl-3-cyclopenten-1-yl)-2-buten-1-ol</div>
                    <div><b>Synonyms:</b> Bacdanol</div>
                    <div><b>CAS No.:</b> 28219-61-6</div>
                    <div><b>EINECS/ELINCS No.:</b> 248-908-8</div>
                    <div><b>Molecular Weight:</b> 236.39</div>
                    <div><b>Formula:</b> C16H28O</div>
                    <div><b>HS Code:</b> 2906.19.90</div>
                    <div><b>Flash point:</b> 120°C</div>
                    <div><b>Odour:</b> Woody, Sandalwood</div>
                </div>
            ),
            applications: 'Perfumery – Fine Fragrance, Personal Care Products, Home & Air Care, Incense'
        },
        {
            id: 5,
            name: 'Anisyl acetone',
            scent: 'Floral Powdery',
            category: 'Aromatic Collection',
            color: '#60A5FA',
            bgGradient: 'from-blue-50 via-sky-50 to-indigo-100',
            accentColor: '#60A5FA',
            imageUrl: '/13.png',
            bgImageUrl: '/5bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 4-(4-Methoxyphenyl)-2-butanone</div>
                    <div><b>Synonyms:</b> Raspberry ketone methyl ether</div>
                    <div><b>CAS No.:</b> 104-20-1</div>
                    <div><b>EINECS/ELINCS No.:</b> 203-184-7</div>
                    <div><b>Molecular Weight:</b> 178.23</div>
                    <div><b>Formula:</b> C11H14O2</div>
                    <div><b>HS Code:</b> 2914.50.00</div>
                    <div><b>Flash point:</b> &gt;100°C</div>
                    <div><b>Odour:</b> Sweet, floral, slightly spicy</div>
                </div>
            ),
            applications: 'Perfumery – Fine Fragrance, Personal Care Products, Soap & Detergents, Incense'
        },
        {
            id: 6,
            name: 'Indoflore',
            scent: 'Muguet Floral',
            category: 'Aromatic Collection',
            color: '#818CF8',
            bgGradient: 'from-indigo-50 via-violet-50 to-purple-100',
            accentColor: '#818CF8',
            imageUrl: '/14.png',
            bgImageUrl: '/6bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 4,8-dimethyldecan-1-al</div>
                    <div><b>Synonyms:</b> Indoflore</div>
                    <div><b>CAS No.:</b> 75490-40-3</div>
                    <div><b>EINECS/ELINCS No.:</b> 278-239-0</div>
                    <div><b>Molecular Weight:</b> 184.32</div>
                    <div><b>Formula:</b> C12H24O</div>
                    <div><b>HS Code:</b> 2912.19.90</div>
                    <div><b>Flash point:</b> 115°C</div>
                    <div><b>Odour:</b> Fresh, floral, Muguet</div>
                </div>
            ),
            applications: 'Perfumery – Fine Fragrance, Personal Care Products, Soap & Detergents, Incense, Flavour'
        },
        {
            id: 7,
            name: 'Nerolin bromelia',
            scent: 'Sweet Floral',
            category: 'Aromatic Collection',
            color: '#F472B6',
            bgGradient: 'from-pink-50 via-rose-50 to-fuchsia-100',
            accentColor: '#F472B6',
            imageUrl: '/8.png',
            bgImageUrl: '/7bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 2-Ethoxynaphthalene</div>
                    <div><b>Synonyms:</b> Nerolin Bromelia</div>
                    <div><b>CAS No.:</b> 93-18-5</div>
                    <div><b>EINECS/ELINCS No.:</b> 202-226-7</div>
                    <div><b>Molecular Weight:</b> 172.22</div>
                    <div><b>Formula:</b> C12H12O</div>
                    <div><b>HS Code:</b> 2909.30.90</div>
                    <div><b>Flash point:</b> 121°C</div>
                    <div><b>Odour:</b> Sweet, floral, orange-blossom</div>
                </div>
            ),
            applications: 'Perfumery – Fine Fragrance, Cosmetic, Soap & Detergents, Household Products, Flavouring, Chemical Intermediate'
        },
        {
            id: 8,
            name: 'Melonal',
            scent: 'Fruity Melon',
            category: 'Aromatic Collection',
            color: '#34D399',
            bgGradient: 'from-emerald-50 via-green-50 to-lime-100',
            accentColor: '#34D399',
            imageUrl: '/7.png',
            bgImageUrl: '/8bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 2,6-Dimethyl-5-heptenal</div>
                    <div><b>Synonyms:</b> Melonal</div>
                    <div><b>CAS No.:</b> 106-72-9</div>
                    <div><b>EINECS/ELINCS No.:</b> 203-427-2</div>
                    <div><b>Molecular Weight:</b> 140.24</div>
                    <div><b>Formula:</b> C9H16O</div>
                    <div><b>HS Code:</b> 2912.19.90</div>
                    <div><b>Flash point:</b> 76°C</div>
                    <div><b>Odour:</b> Green, Melon-like</div>
                </div>
            ),
            applications: 'Perfumery – Fine Fragrance, Personal Care, Soap & Detergents, Household Products, Flavour, Food Industry'
        },
        {
            id: 9,
            name: 'P-hydroxy benzaldehyde',
            scent: 'Almond Cherry',
            category: 'Aromatic Collection',
            color: '#EC4899',
            bgGradient: 'from-pink-50 via-fuchsia-50 to-rose-100',
            accentColor: '#EC4899',
            imageUrl: '/12.png',
            bgImageUrl: '/9bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 4-Hydroxybenzaldehyde</div>
                    <div><b>Synonyms:</b> PHBA</div>
                    <div><b>CAS No.:</b> 123-08-0</div>
                    <div><b>EINECS/ELINCS No.:</b> 204-599-1</div>
                    <div><b>Molecular Weight:</b> 122.12</div>
                    <div><b>Formula:</b> C7H6O2</div>
                    <div><b>HS Code:</b> 2912.49.90</div>
                    <div><b>Flash point:</b> 177°C</div>
                    <div><b>Odour:</b> Mild, almond-like</div>
                </div>
            ),
            applications: 'Perfumery – Fine Fragrance, Cosmetics, Agrochemicals, Personal Care, Flavour'
        },
        {
            id: 10,
            name: 'Raspberry ketone',
            scent: 'Fruity Raspberry',
            category: 'Aromatic Collection',
            color: '#E11D48',
            bgGradient: 'from-rose-50 via-red-50 to-fuchsia-100',
            accentColor: '#E11D48',
            imageUrl: '/16.png',
            bgImageUrl: '/10bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 4-(4-Hydroxyphenyl)butan-2-one</div>
                    <div><b>Synonyms:</b> Rheosmin, Frambinone</div>
                    <div><b>CAS No.:</b> 5471-51-2</div>
                    <div><b>EINECS/ELINCS No.:</b> 226-806-4</div>
                    <div><b>Molecular Weight:</b> 164.2</div>
                    <div><b>Formula:</b> C10H12O2</div>
                    <div><b>HS Code:</b> 2914.50.00</div>
                    <div><b>Flash point:</b> 113°C</div>
                    <div><b>Odour:</b> Sweet, fruity, raspberry</div>
                </div>
            ),
            applications: 'A major component in fruity fragrances and flavors. Used in perfumery, cosmetics, and as a food additive to impart a raspberry scent.'
        },
        {
            id: 11,
            name: 'Alpha amyl cinnamic aldehyde',
            scent: 'Floral Jasmine',
            category: 'Aromatic Collection',
            color: '#FDE047',
            bgGradient: 'from-yellow-50 via-amber-50 to-lime-100',
            accentColor: '#F59E0B',
            imageUrl: '/17.png',
            bgImageUrl: '/11bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 2-Pentyl-3-phenylprop-2-enal</div>
                    <div><b>Synonyms:</b> Amyl cinnamal</div>
                    <div><b>CAS No.:</b> 122-40-7</div>
                    <div><b>EINECS/ELINCS No.:</b> 204-541-5</div>
                    <div><b>Molecular Weight:</b> 202.3</div>
                    <div><b>Formula:</b> C14H18O</div>
                    <div><b>HS Code:</b> 2912.29.90</div>
                    <div><b>Flash point:</b> 100°C</div>
                    <div><b>Odour:</b> Floral, jasmine, waxy</div>
                </div>
            ),
            applications: 'A widely used fragrance ingredient to produce jasmine or floral notes in perfumes, soaps, detergents, and other personal care products.'
        },
        {
            id: 12,
            name: '2,3,5-triaiodo benzoic acid',
            scent: 'Woody Earth',
            category: 'Specialty Chemicals',
            color: '#4ECDC4',
            bgGradient: 'from-teal-50 via-cyan-50 to-blue-100',
            accentColor: '#4ECDC4',
            imageUrl: '/2.png',
            bgImageUrl: '/12bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 2,3,5-Triiodobenzoic acid</div>
                    <div><b>Synonyms:</b> TIBA</div>
                    <div><b>CAS No.:</b> 88-82-4</div>
                    <div><b>EINECS/ELINCS No.:</b> 201-859-2</div>
                    <div><b>Molecular Weight:</b> 499.79</div>
                    <div><b>Formula:</b> C7H3I3O2</div>
                    <div><b>HS Code:</b> 2916.39.90</div>
                    <div><b>Flash point:</b> Not available</div>
                    <div><b>Odour:</b> Odorless</div>
                </div>
            ),
            applications: 'Agrochemical, Botanical Lab'
        },
        {
            id: 13,
            name: 'Cloquintocet-mexyl',
            scent: 'Green Herbal',
            category: 'Specialty Chemicals',
            color: '#6BCB77',
            bgGradient: 'from-green-50 via-emerald-50 to-teal-100',
            accentColor: '#6BCB77',
            imageUrl: '/5.png',
            bgImageUrl: '/13bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 1-Methylhexyl (5-chloroquinolin-8-yl)oxyacetate</div>
                    <div><b>Synonyms:</b> Herbicide safener</div>
                    <div><b>CAS No.:</b> 99607-70-2</div>
                    <div><b>EINECS/ELINCS No.:</b> 404-530-8</div>
                    <div><b>Molecular Weight:</b> 334.2</div>
                    <div><b>Formula:</b> C18H22ClNO3</div>
                    <div><b>HS Code:</b> 2924.29.90</div>
                    <div><b>Flash point:</b> &gt;100°C</div>
                    <div><b>Odour:</b> Odorless</div>
                </div>
            ),
            applications: 'Used in agriculture in combination with herbicides to selectively protect crops like wheat and barley, improving weed control and crop safety.'
        },
        {
            id: 14,
            name: 'Alloxane mono hydrate',
            scent: 'Bitter Almond',
            category: 'Specialty Chemicals',
            color: '#FF6B6B',
            bgGradient: 'from-red-50 via-rose-50 to-pink-100',
            accentColor: '#FF6B6B',
            imageUrl: '/1.png',
            bgImageUrl: '/14bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> Pyrimidine-2,4,5,6(1H,3H)-tetraone monohydrate</div>
                    <div><b>Synonyms:</b> 2,4,5,6(1H,3H)-Pyrimidinetetrone, monohydrate</div>
                    <div><b>CAS No.:</b> 2244-11-3</div>
                    <div><b>EINECS/ELINCS No.:</b> 208-518-7</div>
                    <div><b>Molecular Weight:</b> 160.09</div>
                    <div><b>Formula:</b> C4H4N2O5</div>
                    <div><b>HS Code:</b> 2933.59.95</div>
                    <div><b>Flash point:</b> Not available</div>
                    <div><b>Odour:</b> Odorless</div>
                </div>
            ),
            applications: 'Primarily used in medical research to produce experimental diabetes (Alloxan diabetes) in animals. It helps in studying diabetes and its complications.'
        },
        {
            id: 15,
            name: '1,8-diazafluoren-9-One',
            scent: 'Spicy Floral',
            category: 'Specialty Chemicals',
            color: '#FF7F50',
            bgGradient: 'from-orange-50 via-red-50 to-yellow-100',
            accentColor: '#FF7F50',
            imageUrl: '/6.png',
            bgImageUrl: '/15bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 1H-Cyclopenta[2,1-b:3,4-b']dipyridin-5-one</div>
                    <div><b>Synonyms:</b> DFO</div>
                    <div><b>CAS No.:</b> 54078-29-4</div>
                    <div><b>EINECS/ELINCS No.:</b> Not available</div>
                    <div><b>Molecular Weight:</b> 182.17</div>
                    <div><b>Formula:</b> C11H6N2O</div>
                    <div><b>HS Code:</b> 2933.99.90</div>
                    <div><b>Flash point:</b> Not available</div>
                    <div><b>Odour:</b> Not available</div>
                </div>
            ),
            applications: 'Used in materials science for creating OLEDs (Organic Light Emitting Diodes) and as a building block for synthesizing complex organic molecules and catalysts.'
        },
        {
            id: 16,
            name: 'Murexide',
            scent: 'Warm Woody',
            category: 'Specialty Chemicals',
            color: '#9D4EDD',
            bgGradient: 'from-purple-50 via-violet-50 to-purple-100',
            accentColor: '#9D4EDD',
            imageUrl: '/3.png',
            bgImageUrl: '/16bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 5,5'-Nitrilodibarbituric acid monoammonium salt</div>
                    <div><b>Synonyms:</b> Ammonium purpurate</div>
                    <div><b>CAS No.:</b> 3051-09-0</div>
                    <div><b>EINECS/ELINCS No.:</b> 221-266-6</div>
                    <div><b>Molecular Weight:</b> 302.19</div>
                    <div><b>Formula:</b> C8H8N6O6</div>
                    <div><b>HS Code:</b> 2933.59.95</div>
                    <div><b>Flash point:</b> Not available</div>
                    <div><b>Odour:</b> Odorless</div>
                </div>
            ),
            applications: 'Commonly used in analytical chemistry as an indicator for determining the concentration of calcium, nickel, copper, and other metal ions in a solution.'
        },
        {
            id: 17,
            name: '4-Nitro benzene sulphonyl chloride',
            scent: 'Fresh Citrus',
            category: 'Specialty Chemicals',
            color: '#FFD93D',
            bgGradient: 'from-yellow-50 via-amber-50 to-orange-100',
            accentColor: '#FFA500',
            imageUrl: '/4.png',
            bgImageUrl: '/17bg.png',
            info: (
                <div>
                    <div><b>IUPAC Name:</b> 4-Nitrobenzenesulfonyl chloride</div>
                    <div><b>Synonyms:</b> Nosyl chloride</div>
                    <div><b>CAS No.:</b> 98-74-8</div>
                    <div><b>EINECS/ELINCS No.:</b> 202-697-3</div>
                    <div><b>Molecular Weight:</b> 221.62</div>
                    <div><b>Formula:</b> C6H4ClNO4S</div>
                    <div><b>HS Code:</b> 2904.90.90</div>
                    <div><b>Flash point:</b> 192°C</div>
                    <div><b>Odour:</b> Pungent</div>
                </div>
            ),
            applications: 'Used in the pharmaceutical industry for the synthesis of sulfa drugs and as a reagent in the protection of amino groups in peptide synthesis.'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center mb-8">
                    <Link href="/products" className="mr-4 p-2 rounded-full hover:bg-gray-200 transition">
                        <ChevronLeft size={24} className="text-gray-700" />
                    </Link>
                    <h1 className="text-3xl font-light text-gray-800">All Products</h1>
                </div>

                <div className="space-y-6">
                    {chemicals.map((chemical, index) => (
                        <Link key={chemical.id} href={`/products?chem=${index}`}>
                            <div className="bg-[#1a472a] hover:bg-[#2d5e3e] transition-colors p-4 rounded-lg shadow-md flex justify-between items-center cursor-pointer group">
                                <span className="text-blue-100 font-medium text-lg">{chemical.name}</span>
                                <ChevronLeft size={20} className="text-blue-100 transform rotate-180 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
