
'use client';

'use strict';
import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ChevronRight, ShoppingBag, ChevronLeft, Info, FlaskConical, X, FileDown, List, Menu, Image as ImageIcon, ChevronDown, Eye, Home, Target, Mail, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from '@/lib/utils';
import Link from 'next/link';

function ProductsPageContent() {
  const chemicals = [
    {
      id: 1,
      name: 'Anethole',
      scent: 'Sweet Anise',
      category: 'Aromatic Collection',
      color: '#C4A484',
      bgGradient: 'from-stone-50 via-orange-50 to-amber-100',
      accentColor: '#C4A484',
      imageUrl: '/11.png',
      bgImageUrl: '/1bg.png',
      casNo: '104-46-1',
      formula: 'C10H12O',
      flashPoint: '91°C',
      odourProfile: 'Sweet, Anise, Licorice',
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
      msdsFilename: 'Anethole MSDS.pdf',
      applications: <div>Anethole is a versatile compound widely utilized across various industries. In the realm of <b>flavors and fragrances</b>, it provides a distinct sweet anise profile, making it a key ingredient in <b>confectionery</b> and <b>oral care products</b>. Its <b>pharmaceutical applications</b> are significant, often serving as a precursor in drug synthesis. Additionally, it finds use in the <b>food industry</b> as a flavoring agent, in <b>cosmetics and personal care</b> for its scent, and even in <b>agriculture</b> for its potential bioactive properties.</div>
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
      casNo: '4707-47-5',
      formula: 'C10H12O4',
      flashPoint: '148°C',
      odourProfile: 'Mossy, earthy, phenolic',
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
      msdsFilename: 'Evernyl MSDS.pdf',
      applications: <div>Evernyl is a crucial ingredient in <b>modern perfumery</b>, celebrated for its ability to replicate the rich, mossy, and earthy notes of oakmoss. As a <b>synthetic substitute</b>, it offers a sustainable and consistent alternative to natural oakmoss, which is often restricted. Its stability and distinct odor profile make it indispensable in creating sophisticated <b>chypre and fougère fragrances</b>, as well as in various <b>cosmetic formulations</b> where a lasting, earthy base note is desired.</div>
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
      casNo: '67801-20-1',
      formula: 'C16H30O',
      flashPoint: '>100°C',
      odourProfile: 'Rich, warm, creamy sandalwood',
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
      msdsFilename: 'Sandelwood Mysore MSDS.pdf',
      applications: <div>Sandal Mysore Core is a premium synthetic sandalwood material, highly valued in <b>fine fragrance perfumery</b>. It captures the warm, creamy, and rich woody character of traditional Mysore sandalwood. This ingredient is extensively used to impart elegance and longevity to perfumes. Beyond fine fragrances, it enhances the olfactory experience in <b>high-end cosmetics</b> and <b>personal care products</b>, providing a luxurious and soothing scent profile.</div>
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
      casNo: '28219-61-6',
      formula: 'C16H28O',
      flashPoint: '120°C',
      odourProfile: 'Woody, Sandalwood',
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
      msdsFilename: 'Bacdanol MSDS.pdf',
      applications: <div>Bacdanol is a powerful sandalwood note known for its excellent diffusion and substantivity. It is a staple in <b>fine fragrance perfumery</b>, adding a radiant and woody depth to compositions. Its versatility extends to <b>personal care products</b>, where it offers a clean and enduring scent. In the <b>home and air care sector</b>, Bacdanol is favored for its ability to create a warm and inviting atmosphere. It is also a popular choice in <b>incense manufacturing</b> due to its rich and meditative aroma.</div>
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
      casNo: '104-20-1',
      formula: 'C11H14O2',
      flashPoint: '>100°C',
      odourProfile: 'Sweet, floral, slightly spicy',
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
      msdsFilename: 'Anisyl Acetone MSDS.pdf',
      applications: <div>Anisyl Acetone is characterized by its sweet, floral, and slightly spicy aroma, reminiscent of raspberry and jasmine. It serves as a valuable modifier in <b>fine fragrances</b>, adding complexity and sweetness. In <b>personal care products</b>, <b>soaps</b>, and <b>detergents</b>, it provides a pleasant and lasting scent that survives processing. Its unique profile also makes it suitable for <b>incense</b>, where it contributes a sweet and comforting note.</div>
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
      casNo: '75490-40-3',
      formula: 'C12H24O',
      flashPoint: '115°C',
      odourProfile: 'Fresh, floral, Muguet',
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
      msdsFilename: 'INDOLAROME.pdf',
      applications: <div>Indoflore is a unique ingredient offering a fresh, floral, and muguet (lily-of-the-valley) character with ozonic nuances. It is widely employed in <b>fine fragrances</b> to introduce a transparent and airy floralcy. Its stability makes it an excellent choice for <b>functional perfumery</b>, including <b>soaps and detergents</b>, where it imparts a clean and fresh scent. Additionally, it finds application in <b>incense</b> and certain <b>flavor formulations</b>, adding a subtle floral touch.</div>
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
      casNo: '93-18-5',
      formula: 'C12H12O',
      flashPoint: '121°C',
      odourProfile: 'Sweet, floral, orange-blossom',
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
      msdsFilename: 'Nerolin bromelia.pdf',
      applications: <div>Nerolin Bromelia is distinguished by its sweet, floral, and orange-blossom-like odor. It is a classic ingredient in <b>perfumery</b>, particularly for creating long-lasting <b>fine fragrances</b> and <b>cosmetics</b>. Its robustness allows it to perform well in <b>soaps</b>, <b>detergents</b>, and <b>household products</b>, masking base odors effectively. Furthermore, it serves as a <b>flavoring agent</b> and a <b>chemical intermediate</b> in the synthesis of other valuable compounds.</div>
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
      casNo: '106-72-9',
      formula: 'C9H16O',
      flashPoint: '76°C',
      odourProfile: 'Green, Melon-like',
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
      msdsFilename: 'Melonal MSDS.pdf',
      applications: <div>Melonal is renowned for its potent and fresh melon-like scent, which adds a watery and green dimension to <b>fragrances</b>. It is a key component in creating modern, aquatic, and fresh perfume accords. In <b>personal care</b> and <b>household products</b>, Melonal imparts a crisp and refreshing feeling. It is also utilized in the <b>flavor and food industry</b> to enhance fruit flavors, particularly melon and cucumber notes, providing a natural and juicy impression.</div>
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
      casNo: '123-08-0',
      formula: 'C7H6O2',
      flashPoint: '177°C',
      odourProfile: 'Mild, almond-like',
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
      msdsFilename: 'P-hydroxy benzaldehyde.pdf',
      applications: <div>P-Hydroxybenzaldehyde is an aromatic aldehyde with a mild, almond-like odor. It plays a significant role in the <b>fragrance and flavor industries</b>, often used to impart nutty and sweet nuances. In <b>cosmetics and personal care</b>, it serves as a fragrance ingredient. Beyond its olfactory uses, it is a vital intermediate in the <b>agrochemical industry</b> and is used in the synthesis of various <b>pharmaceuticals</b> and organic compounds.</div>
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
      casNo: '5471-51-2',
      formula: 'C10H12O2',
      flashPoint: '113°C',
      odourProfile: 'Sweet, fruity, raspberry',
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
      msdsFilename: 'Rasberry Ketone MSDS.pdf',
      applications: <div>Raspberry Ketone is the primary aroma compound of red raspberries. It is extensively used in the <b>flavor industry</b> to create authentic fruit profiles for <b>beverages, candies, and desserts</b>. In <b>perfumery</b> and <b>cosmetics</b>, it adds a sweet, fruity, and warm note, essential for berry accords. Additionally, it has gained attention in the <b>weight management supplement</b> market, although its primary industrial application remains in fragrance and flavor formulation.</div>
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
      casNo: '122-40-7',
      formula: 'C14H18O',
      flashPoint: '100°C',
      odourProfile: 'Floral, jasmine, waxy',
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
      msdsFilename: 'Alpha Amyl cinnamic aldehyde MSDS.pdf',
      applications: <div>Alpha Amyl Cinnamic Aldehyde is a fundamental ingredient in the creation of <b>jasmine and other floral fragrances</b>. It provides a broad, warm, and oily-floral character that is essential for building realistic floral bouquets. Its excellent stability and cost-effectiveness make it a workhorse in <b>functional perfumery</b>, including <b>soaps, detergents, and fabric softeners</b>, ensuring a lasting and pleasant floral scent.</div>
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
      casNo: '88-82-4',
      formula: 'C7H3I3O2',
      flashPoint: 'Not available',
      odourProfile: 'Odorless',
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
      msdsFilename: '1.pdf',
      applications: <div>2,3,5-Triiodobenzoic acid (TIBA) is a specialized plant growth regulator used primarily in <b>agriculture</b> and <b>botanical research</b>. It functions by inhibiting the transport of auxin, a key plant hormone, thereby influencing plant growth patterns. This property allows it to be used to increase soybean yields, modify plant architecture, and study hormonal transport mechanisms in botanical laboratories.</div>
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
      casNo: '99607-70-2',
      formula: 'C18H22ClNO3',
      flashPoint: '>100°C',
      odourProfile: 'Odorless',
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
      msdsFilename: '1.pdf',
      applications: <div>Cloquintocet-mexyl is a critical safener used in <b>agriculture</b> to enhance the selectivity of <b>herbicides</b>. When applied in combination with specific herbicides, it protects crops such as wheat and barley from herbicide injury without reducing weed control efficacy. This ensures higher crop yields and safer application of potent weed management solutions.</div>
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
      casNo: '2244-11-3',
      formula: 'C4H4N2O5',
      flashPoint: 'Not available',
      odourProfile: 'Odorless',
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
      msdsFilename: 'Alloxane mono hydrate.pdf',
      applications: <div>Alloxan Monohydrate is a compound of significant importance in <b>medical and biological research</b>. It is primarily utilized to induce <b>experimental diabetes</b> in laboratory animals by selectively destroying insulin-producing beta cells in the pancreas. This model allows researchers to study the mechanisms of diabetes, test potential treatments, and investigate diabetic complications.</div>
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
      casNo: '54078-29-4',
      formula: 'C11H6N2O',
      flashPoint: 'Not available',
      odourProfile: 'Not available',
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
      msdsFilename: '1,8-diaazafluoreb-9-one MSDS.pdf',
      applications: <div>1,8-Diazafluoren-9-one (DFO) is a versatile chemical intermediate with applications in <b>materials science</b> and <b>forensics</b>. It is used in the synthesis of <b>organic light-emitting diodes (OLEDs)</b> and other optoelectronic materials. Additionally, DFO is a potent reagent for detecting <b>latent fingerprints</b> on porous surfaces, making it a valuable tool in forensic science.</div>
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
      casNo: '3051-09-0',
      formula: 'C8H8N6O6',
      flashPoint: 'Not available',
      odourProfile: 'Odorless',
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
      msdsFilename: 'Murexide MSDS Template.pdf',
      applications: <div>Murexide is a well-established complexometric indicator used in <b>analytical chemistry</b>. It is particularly effective for the <b>titration</b> of calcium, copper, nickel, and other metal ions. Its distinct color change in the presence of these metals allows for precise determination of metal concentrations in various solutions, making it a staple in chemical laboratories.</div>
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
      casNo: '98-74-8',
      formula: 'C6H4ClNO4S',
      flashPoint: '192°C',
      odourProfile: 'Pungent',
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
      msdsFilename: '4-Nitro Benzene Sulphonyl Chloride MSDS.pdf',
      applications: <div>4-Nitrobenzenesulfonyl chloride is a reactive sulfonyl chloride widely used in <b>organic synthesis</b>. It serves as a crucial intermediate in the <b>pharmaceutical industry</b> for the production of sulfa drugs and other therapeutic agents. In <b>peptide synthesis</b> and <b>biochemistry</b>, it acts as a protecting group for amines, facilitating the construction of complex molecular structures.</div>
    },
  ];

  const searchParams = useSearchParams();
  const initialChemIndex = searchParams.get('chem');

  const [selectedIndex, setSelectedIndex] = React.useState(initialChemIndex ? parseInt(initialChemIndex, 10) : 0);
  const [floatingElements, setFloatingElements] = React.useState<{ id: number; left: number; top: number; delay: number; duration: number; }[]>([]);
  const [animationDirection, setAnimationDirection] = React.useState<'next' | 'prev' | 'none'>('none');
  const [previousIndex, setPreviousIndex] = React.useState(0);
  const [logoCacheKey, setLogoCacheKey] = React.useState<number | null>(null);

  const [productsDialogOpen, setProductsDialogOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [imageDialogOpen, setImageDialogOpen] = React.useState(false);
  const [pdfViewerOpen, setPdfViewerOpen] = React.useState(false);
  const [openSection, setOpenSection] = React.useState<'info' | 'applications' | 'msds' | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const preloadEssentialImages = async () => {
      // Only wait for the first image to show the page quickly
      const essentialImages = [
        chemicals[selectedIndex].bgImageUrl,
        chemicals[(selectedIndex + 1) % chemicals.length].bgImageUrl
      ];

      const imagePromises = essentialImages.map((src) => {
        return new Promise((resolve) => {
          const img = new window.Image();
          img.src = src;
          img.onload = resolve;
          img.onerror = resolve;
        });
      });

      await Promise.all(imagePromises);
      setIsLoading(false);

      // Silently preload the rest in the background
      chemicals.forEach((chemical, index) => {
        if (index !== selectedIndex && index !== (selectedIndex + 1) % chemicals.length) {
          const img = new window.Image();
          img.src = chemical.bgImageUrl;
        }
      });
    };

    preloadEssentialImages();
  }, [chemicals, selectedIndex]);



  const selected = chemicals[selectedIndex];
  const previous = chemicals[previousIndex];
  const nextChemicalIndex = (selectedIndex + 1) % chemicals.length;
  const prevChemicalIndex = (selectedIndex - 1 + chemicals.length) % chemicals.length;

  const handleNext = React.useCallback(() => {
    setAnimationDirection('next');
    setPreviousIndex(selectedIndex);
    setSelectedIndex((prev) => (prev + 1) % chemicals.length);
  }, [selectedIndex, chemicals.length]);

  const handlePrev = React.useCallback(() => {
    setAnimationDirection('prev');
    setPreviousIndex(selectedIndex);
    setSelectedIndex((prev) => (prev - 1 + chemicals.length) % chemicals.length);
  }, [selectedIndex, chemicals.length]);

  React.useEffect(() => {
    // Reset open section when chemical changes
    setOpenSection(null);
  }, [selectedIndex]);

  React.useEffect(() => {
    // Generate floating elements only once
    const elements = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: i * 0.2,
      duration: 15 + Math.random() * 10
    }));
    setFloatingElements(elements);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleNext, handlePrev]);

  const handleDotClick = (index: number) => {
    if (index > selectedIndex) {
      setAnimationDirection('next');
    } else if (index < selectedIndex) {
      setAnimationDirection('prev');
    } else {
      setAnimationDirection('none');
    }
    setPreviousIndex(selectedIndex);
    setSelectedIndex(index);
  }

  const getTitleFontSize = (name: string) => {
    const longNames = [
      'Alloxane mono hydrate',
      '2,3,5-triaiodo benzoic acid',
      'Cloquintocet-mexyl',
      '1,8-diazafluoren-9-One',
      'Sandal mysore core',
      'P-hydroxy benzaldehyde',
      '4-Nitro benzene sulphonyl chloride',
      'Alpha amyl cinnamic aldehyde'
    ];
    return longNames.includes(name) ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl md:text-7xl';
  }

  const handleSectionToggle = (section: 'info' | 'applications' | 'msds') => {
    setOpenSection(prev => prev === section ? null : section);
  };

  const router = useRouter();

  const handleProductsClick = () => {
    router.push('/all-products');
    setMobileMenuOpen(false);
  };

  const handleProductSelect = (index: number) => {
    handleDotClick(index);
    // setProductsDialogOpen(false); // No longer needed
  };

  const handleInquireNow = () => {
    const phoneNumber = '+917058921873';
    const message = `I want to inquire about ${selected.name}`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleDownloadMSDS = () => {
    const link = document.createElement('a');
    link.href = `/${selected.msdsFilename}`;
    link.download = selected.msdsFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const TextContent = ({ item, index }: { item: typeof chemicals[0], index: number }) => (
    <div className="flex-1 max-w-xl text-center md:text-left">
      <div className="mb-4">
        <span className="text-lg font-mono" style={{ color: item.accentColor }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="text-lg font-mono text-gray-800 text-opacity-50">
          {' '}/ {String(chemicals.length).padStart(2, '0')}
        </span>
      </div>

      <div className="mb-8">
        <p className="text-gray-800 text-lg font-light mb-2">{item.category}</p>
        <h2 className={`${getTitleFontSize(item.name)} font-light italic text-gray-800 leading-tight`}>
          {item.name}
          {item.category !== 'Specialty Chemicals' && (
            <>
              <br />
              <span style={{ color: item.accentColor }}>{item.scent}</span>
            </>
          )}
        </h2>
      </div>

      <div className="md:hidden my-8">
        <Button onClick={() => setImageDialogOpen(true)} variant="outline" className="bg-white/50 text-black">
          <ImageIcon className="mr-2 h-4 w-4" />
          Show Structure
        </Button>
      </div>

      <div className="mt-8 sm:mt-12 w-full">
        <Collapsible open={openSection !== null} onOpenChange={(isOpen) => { if (!isOpen) setOpenSection(null); }}>
          <div className="flex items-center space-x-2 rounded-full bg-white/50 p-1">
            <Button
              onClick={() => handleSectionToggle('info')}
              className={cn(
                "flex-1 justify-center rounded-full text-sm sm:text-base transition-all",
                openSection === 'info' ? 'bg-white text-gray-800 shadow' : 'bg-transparent text-gray-600',
                openSection !== null && openSection !== 'info' && "flex-none"
              )}
              variant="ghost"
              size={openSection !== null && openSection !== 'info' ? "icon" : "sm"}
            >
              {openSection !== null && openSection !== 'info' ? <Info size={18} /> : 'INFO'}
            </Button>
            <Button
              onClick={() => handleSectionToggle('applications')}
              className={cn(
                "flex-1 justify-center rounded-full text-sm sm:text-base transition-all",
                openSection === 'applications' ? 'bg-white text-gray-800 shadow' : 'bg-transparent text-gray-600',
                openSection !== null && openSection !== 'applications' && "flex-none"
              )}
              variant="ghost"
              size={openSection !== null && openSection !== 'applications' ? "icon" : "sm"}
            >
              {openSection !== null && openSection !== 'applications' ? <FlaskConical size={18} /> : 'APPLICATIONS'}
            </Button>
            <Button
              onClick={() => handleSectionToggle('msds')}
              className={cn(
                "flex-1 justify-center rounded-full text-sm sm:text-base transition-all",
                openSection === 'msds' ? 'bg-white text-gray-800 shadow' : 'bg-transparent text-gray-600',
                openSection !== null && openSection !== 'msds' && "flex-none"
              )}
              variant="ghost"
              size={openSection !== null && openSection !== 'msds' ? "icon" : "sm"}
            >
              {openSection !== null && openSection !== 'msds' ? <FileDown size={18} /> : 'MSDS'}
            </Button>
          </div>
          <CollapsibleContent className="mt-4 text-left font-light text-gray-700 text-sm space-y-1 bg-white/30 backdrop-blur-sm p-4 rounded-xl">
            {openSection === 'info' && item.info}
            {openSection === 'applications' && item.applications}
            {openSection === 'msds' && (
              <div>
                <p>View the Material Safety Data Sheet for {item.name}.</p>
                <div className="flex gap-2 mt-2">
                  <Button onClick={() => setPdfViewerOpen(true)} variant="outline" className="bg-white/50 hover:bg-white/80 w-full sm:w-auto">
                    <Eye className="mr-2 h-4 w-4" />
                    View PDF
                  </Button>
                </div>
              </div>
            )}
          </CollapsibleContent>
        </Collapsible>
      </div>

    </div>
  );


  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-green-200 border-t-green-600"></div>
          <p className="text-lg font-light text-green-800 animate-pulse">Loading Collection...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-sans bg-gradient-to-br ${selected.bgGradient} transition-colors duration-500 relative overflow-hidden flex flex-col`}>
      <div className="absolute top-0 left-0 w-full h-screen z-0 opacity-50">
        {animationDirection !== 'none' && (
          <div className={`absolute inset-0 ${animationDirection === 'next' ? 'slide-next-exit' : 'slide-prev-exit'}`}>
            <Image
              key={`${previous.id}-bg`}
              src={previous.bgImageUrl}
              alt=""
              fill
              className={`object-cover blur-light ${previous.id === 7 ? 'scale-[1.2]' : ''}`}
            />
          </div>
        )}
        <div
          className={`absolute inset-0 ${animationDirection !== 'none' ? (animationDirection === 'next' ? 'slide-next-enter' : 'slide-prev-enter') : ''}`}
          onAnimationEnd={() => setAnimationDirection('none')}
        >
          <Image
            key={`${selected.id}-bg`}
            src={selected.bgImageUrl}
            alt=""
            fill
            priority={true}
            className={`object-cover blur-light ${selected.id === 7 ? 'scale-[1.2]' : ''}`}
          />
        </div>
      </div>


      {/* Animated floating blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {floatingElements.map((el) => (
          <div
            key={el.id}
            className="absolute rounded-full opacity-20 blur-3xl"
            style={{
              width: `${100 + el.id * 50}px`,
              height: `${100 + el.id * 50}px`,
              left: `${el.left}%`,
              top: `${el.top}%`,
              backgroundColor: selected.color,
              animationName: 'float',
              animationDuration: `${el.duration}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDelay: `${el.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Bottom Quick Specs Bar */}
      <div className="hidden md:block absolute bottom-0 left-0 w-full bg-white/30 backdrop-blur-md border-t border-white/20 px-4 py-4 sm:py-6 z-10">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4 text-sm sm:text-base">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">CAS No.</span>
            <span className="font-mono text-gray-800">{selected.casNo || 'N/A'}</span>
          </div>
          <div className="w-px h-8 bg-gray-400/30 hidden sm:block"></div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Formula</span>
            <span className="font-mono text-gray-800">{selected.formula || 'N/A'}</span>
          </div>

          <div className="w-px h-8 bg-gray-400/30 hidden sm:block"></div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Odour</span>
            <span className="font-medium text-gray-800 truncate max-w-[150px] sm:max-w-[200px]">{selected.odourProfile || 'N/A'}</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(20px); }
        }
        @keyframes slideInFromRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutToLeft {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(-100%); opacity: 0; }
        }
        @keyframes slideInFromLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutToRight {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }

        .slide-next-enter {
          animation: slideInFromRight 0.5s ease-in-out forwards;
        }
        .slide-next-exit {
          animation: slideOutToLeft 0.5s ease-in-out forwards;
        }
        .slide-prev-enter {
          animation: slideInFromLeft 0.5s ease-in-out forwards;
        }
        .slide-prev-exit {
          animation: slideOutToRight 0.5s ease-in-out forwards;
        }
        
        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border-width: 0;
        }

        /* Custom scrollbar styles */
        .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
            background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.1);
            border-radius: 3px;
            transition: background 0.3s ease;
        }

        .custom-scrollbar:hover::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.3);
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 0, 0, 0.4);
        }

        /* Firefox scrollbar */
        .custom-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: rgba(0, 0, 0, 0.1) transparent;
        }

        .custom-scrollbar:hover {
            scrollbar-color: rgba(0, 0, 0, 0.3) transparent;
        }

        /* Light blur for mobile backgrounds */
        @media (max-width: 768px) {
          .blur-light {
            filter: blur(3px);
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="relative z-20 flex justify-between items-center p-4 sm:px-8 sm:pt-8">
        <Link href="/">
          {logoCacheKey && <Image src={`/logo.png?v=${logoCacheKey}`} alt="CLEAROMA logo" width={150} height={50} className="cursor-pointer" />}
        </Link>
        <div className="hidden md:flex gap-12 text-gray-800 font-light">
          <Link href="/" className="hover:opacity-70 transition">Home</Link>
          <Link href="/about" className="hover:opacity-70 transition">About</Link>
          <button onClick={handleProductsClick} className="hover:opacity-70 transition">Products</button>
          <Link href="/strategies" className="hover:opacity-70 transition">Strategies</Link>
          <Link href="/#contact" className="hover:opacity-70 transition">Contact</Link>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleInquireNow}
            className="bg-white rounded-full px-4 py-2 sm:px-6 font-semibold text-gray-800 flex items-center gap-2 hover:shadow-lg transition text-sm sm:text-base">
            <ShoppingBag size={16} className="sm:size-18" />
            <span className="hidden sm:inline">Inquire Now</span>
          </button>
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6 text-gray-800" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] p-0 border-l border-gray-100 bg-white">
              <SheetHeader>
                <SheetTitle className="sr-only">Main Menu</SheetTitle>
              </SheetHeader>
              {/* Decorative Background Elements */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-gray-100 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gray-50 rounded-full blur-3xl" />
              </div>

              <div className="relative z-10 flex flex-col h-full px-8 py-12">
                {/* Logo/Brand */}
                <div className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-900 tracking-wide">CLEAROMA</h2>
                  <p className="text-gray-400 text-sm mt-1">Premium Chemicals</p>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 flex flex-col gap-2">
                  {[
                    { href: "/", label: "Home", icon: Home },
                    { href: "/about", label: "About", icon: Info },
                    { href: "/products", label: "Products", icon: FlaskConical, isActive: true },
                    { href: "/strategies", label: "Strategies", icon: Target },
                    { href: "/#contact", label: "Contact", icon: Mail },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`group flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 border border-transparent ${item.isActive ? 'text-green-700 bg-green-50/50 border-green-100/50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/50 hover:border-green-100/50'}`}
                        style={{ animationDelay: `${idx * 50}ms` }}
                      >
                        <div className={`p-2.5 rounded-xl transition-all duration-300 ${item.isActive ? 'bg-white shadow-sm' : 'bg-gray-50 group-hover:bg-white group-hover:shadow-sm'}`}>
                          <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <span className="text-lg font-medium tracking-tight leading-none">{item.label}</span>
                        <ChevronRight className="ml-auto w-4 h-4 text-gray-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </Link>
                    );
                  })}
                </nav>

                {/* CTA Button */}
                <div className="mt-auto pt-8">
                  <button
                    onClick={() => { setMobileMenuOpen(false); handleInquireNow(); }}
                    className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-5 rounded-2xl font-bold shadow-lg shadow-green-100/50 hover:shadow-xl hover:shadow-green-200/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
                  >
                    <span className="text-lg">Inquire Now</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Footer */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-gray-300 text-xs text-center">© 2025 Clearoma Chemicals</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="relative z-10 flex-grow flex items-center justify-center">
        <button onClick={handlePrev} className="fixed left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 text-gray-800 bg-white/20 rounded-full p-1 sm:p-2 hover:bg-white/40 transition">
          <ChevronLeft className="size-5 sm:size-6 md:size-8" />
        </button>

        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mx-auto px-4 sm:px-8 md:px-16 py-8 sm:py-12">
          {/* Left Content */}
          <div className="w-full md:w-auto flex-1 max-w-xl text-center md:text-left mb-8 md:mb-0 md:bg-transparent bg-white/30 md:backdrop-blur-none backdrop-blur-sm rounded-2xl p-4 md:p-0">
            <TextContent item={selected} index={selectedIndex} />
          </div>

          {/* Right Content - Product Display */}
          <div className="flex-1 relative w-full h-[300px] sm:h-[400px] md:h-[500px] md:w-[500px] flex items-center justify-center">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 rounded-3xl flex items-center justify-center overflow-hidden">
                {/* Chemical Structure Image Layer */}
                <div className="relative z-10 w-full h-full">
                  {animationDirection !== 'none' && (
                    <Image
                      key={previous.id}
                      src={previous.imageUrl}
                      alt={previous.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 500px"
                      priority={true}
                      className={`object-contain rounded-2xl p-4 absolute ${animationDirection === 'next' ? 'slide-next-exit' : 'slide-prev-exit'}`}
                      data-ai-hint="chemical structure"
                    />
                  )}
                  <Image
                    key={selected.id}
                    src={selected.imageUrl}
                    alt={selected.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    priority={true}
                    className={`object-contain rounded-2xl p-4 ${animationDirection !== 'none' ? (animationDirection === 'next' ? 'slide-next-enter' : 'slide-prev-enter') : ''}`}
                    onAnimationEnd={() => animationDirection !== 'none' && setAnimationDirection('none')}
                    data-ai-hint="chemical structure"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <button onClick={handleNext} className="fixed right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 text-gray-800 bg-white/20 rounded-full p-1 sm:p-2 hover:bg-white/40 transition">
          <ChevronRight className="size-5 sm:size-6 md:size-8" />
        </button>
      </div>


      {/* Products Dialog */}
      <Dialog open={productsDialogOpen} onOpenChange={setProductsDialogOpen}>
        <DialogContent className="bg-white/30 backdrop-blur-xl border-white/50 text-gray-800 rounded-2xl max-h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl font-light">
              <List className="w-6 h-6" />
              All Chemicals
            </DialogTitle>
          </DialogHeader>
          <div className="overflow-y-auto pr-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {chemicals.map((chem, idx) => (
                <button
                  key={chem.id}
                  onClick={() => handleProductSelect(idx)}
                  className="text-left p-4 rounded-lg hover:bg-white/20 transition-colors duration-200"
                >
                  <div className="font-bold text-lg text-gray-800">{chem.name}</div>
                  <div className="font-light text-sm">{chem.scent}</div>
                </button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Image Dialog (for mobile) */}
      <Dialog open={imageDialogOpen} onOpenChange={setImageDialogOpen}>
        <DialogContent className="bg-white/90 border-white/50 text-gray-800 rounded-2xl p-2 sm:p-4">
          <DialogHeader>
            <DialogTitle className="text-lg font-light text-center">{selected.name}</DialogTitle>
            <DialogDescription className="sr-only">A chemical structure image for {selected.name}</DialogDescription>
          </DialogHeader>
          <div className="relative w-full h-[60vh]">
            <Image
              src={selected.imageUrl}
              alt={selected.name}
              fill
              sizes="100vw"
              className="object-contain"
              data-ai-hint="chemical structure"
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* PDF Viewer Dialog */}
      <Dialog open={pdfViewerOpen} onOpenChange={setPdfViewerOpen}>
        <DialogContent className="max-w-4xl w-full h-[80vh] bg-white rounded-xl p-0 overflow-hidden flex flex-col gap-0">
          <DialogHeader className="p-4 border-b">
            <DialogTitle className="flex items-center justify-between">
              <span>MSDS - {selected.name}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="w-full flex-1 bg-gray-100">
            <iframe
              src={`/${selected.msdsFilename}#toolbar=0`}
              className="w-full h-full"
              title={`MSDS for ${selected.name}`}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Image Preloading */}
      <div style={{ display: 'none' }}>
        {logoCacheKey && <>
          <Image
            src={chemicals[nextChemicalIndex].imageUrl}
            alt={`Preload next: ${chemicals[nextChemicalIndex].name}`}
            width={500}
            height={500}
            priority={true}
          />
          <Image
            src={chemicals[prevChemicalIndex].imageUrl}
            alt={`Preload previous: ${chemicals[prevChemicalIndex].name}`}
            width={500}
            height={500}
            priority={true}
          />
          <Image
            src={`${chemicals[nextChemicalIndex].bgImageUrl}?v=${logoCacheKey}`}
            alt=""
            width={1920}
            height={1080}
            priority
          />
          <Image
            src={`${chemicals[prevChemicalIndex].bgImageUrl}?v=${logoCacheKey}`}
            alt=""
            width={1920}
            height={1080}
            priority
          />
        </>}
      </div>

      {/* Navigation Dots */}



    </div>
  );
}

export default function ClearomaFragrance() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <ProductsPageContent />
    </React.Suspense>
  );
}
