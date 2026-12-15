import type { ClothingSizeConversionRow } from '../components/sizeGuide/ConvertingGuide';
import type { ShoeSizeRow } from '../components/sizeGuide/ShoeSizeTable';
import type { ClothingSizeRow } from '../components/sizeGuide/SizeGuide';

export const womenSizes: ShoeSizeRow[] = [
  { eu: '36', uk: '3.5', us: '5.5', footLength: '22.4' },
  { eu: '37', uk: '4.5', us: '6.5', footLength: '23.3' },
  { eu: '38', uk: '5', us: '7', footLength: '23.7' },
  { eu: '39', uk: '6', us: '8', footLength: '24.5' },
  { eu: '40', uk: '6.5', us: '8.5', footLength: '25.0' },
  { eu: '41', uk: '7.5', us: '9.5', footLength: '25.8' },
  { eu: '42', uk: '8', us: '10', footLength: '26.2' },
];

export const menSizes: ShoeSizeRow[] = [
  { eu: '40', uk: '6', us: '7', footLength: '24.5' },
  { eu: '41', uk: '7', us: '8', footLength: '25.4' },
  { eu: '42', uk: '7.5', us: '8.5', footLength: '25.8' },
  { eu: '43', uk: '8.5', us: '9.5', footLength: '26.7' },
  { eu: '44', uk: '9', us: '10', footLength: '27.1' },
  { eu: '45', uk: '10', us: '11', footLength: '27.9' },
  { eu: '46', uk: '11', us: '12', footLength: '28.8' },
];

export const kidsSizes: ShoeSizeRow[] = [
  { eu: '24', uk: '7', us: '7.5C', footLength: '14.3' },
  { eu: '25', uk: '7.5', us: '8C', footLength: '14.7' },
  { eu: '26', uk: '8.5', us: '9C', footLength: '15.5' },
  { eu: '27', uk: '9.5', us: '10C', footLength: '16.4' },
  { eu: '28', uk: '10.5', us: '11C', footLength: '17.2' },
  { eu: '29', uk: '11', us: '11.5C', footLength: '17.6' },
  { eu: '30', uk: '12', us: '12.5C', footLength: '18.5' },
  { eu: '31', uk: '12.5', us: '13C', footLength: '18.9' },
  { eu: '32', uk: '13.5', us: '1Y', footLength: '19.8' },
  { eu: '33', uk: '1', us: '1.5Y', footLength: '20.2' },
  { eu: '34', uk: '2', us: '2.5Y', footLength: '21.0' },
];

export const clothingSizeGuide: ClothingSizeRow[] = [
  { eu: '32', international: 'XXS', bust: '76', waist: '63', hips: '85' },
  { eu: '34', international: 'XS', bust: '80', waist: '66', hips: '89' },
  { eu: '36', international: 'S', bust: '84', waist: '69', hips: '93' },
  { eu: '38', international: 'M', bust: '88', waist: '72', hips: '97' },
  { eu: '40', international: 'L', bust: '92', waist: '76', hips: '100' },
  { eu: '42', international: 'XL', bust: '96', waist: '80', hips: '103' },
  { eu: '44', international: 'XXL', bust: '100', waist: '85', hips: '106' },
  { eu: '46', international: '3XL', bust: '104', waist: '90', hips: '109' },
  { eu: '48', international: '4XL', bust: '110', waist: '96.5', hips: '114' },
];

export const clothingSizeConversionGuide: ClothingSizeConversionRow[] = [
  { eu: '32', international: 'XXS', it: '34', fr: '38', uk: '4' },
  { eu: '34', international: 'XS', it: '36', fr: '40', uk: '6' },
  { eu: '36', international: 'S', it: '38', fr: '42', uk: '8' },
  { eu: '38', international: 'M', it: '40', fr: '44', uk: '10' },
  { eu: '40', international: 'L', it: '42', fr: '46', uk: '12' },
  { eu: '42', international: 'XL', it: '44', fr: '48', uk: '14' },
  { eu: '44', international: 'XXL', it: '46', fr: '50', uk: '16' },
  { eu: '46', international: '3XL', it: '48', fr: '52', uk: '18' },
  { eu: '48', international: '4XL', it: '50', fr: '54', uk: '20' },
];
